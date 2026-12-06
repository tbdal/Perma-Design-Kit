// Hands a file the app just built back as a plain https download (Werkstatt #739). Firefox on Android, as an
// installed app, opens a blob: download link in the normal browser, where the blob does not exist: the user
// only sees about:blank. So the app uploads the file here and opens a short-lived link instead.
// Files live only in memory, for TTL_MS, under an unguessable token; served as attachment, never rendered.
// linkBase (PDK_DATEI_BASE) puts the link on a host outside the app's manifest scope: Firefox opens any link
// on the app's own host in the installed app again, even when pasted into the browser, and the app cannot
// download. Dev: https://export.permadesignkit.org/dev (server/nginx/export.permadesignkit.org.conf).
import { randomBytes } from 'node:crypto';

export const TTL_MS = 10 * 60_000;
export const MAX_BYTES = 25 * 1024 * 1024;   // like the backup routes
const MAX_TOTAL = 200 * 1024 * 1024;         // all files held at once
const PER_IP = 20;                           // uploads per address and TTL window

export function createDateiStore({ now = () => Date.now() } = {}) {
  const files = new Map();   // token → { name, type, body, until }
  const uploads = new Map(); // ip key → upload times
  const sweep = () => {
    const t = now();
    for (const [k, f] of files) if (f.until <= t) files.delete(k);
    for (const [k, ts] of uploads) if (!ts.some(x => t - x < TTL_MS)) uploads.delete(k);
  };
  return {
    /** null when this address uploaded too much or the store is full. */
    put(ip, name, type, body) {
      sweep();
      const t = now();
      ip = String(ip ?? '').includes(':') ? String(ip).split(':').slice(0, 4).join(':') : String(ip ?? ''); // an IPv6 /64 counts as one
      const recent = (uploads.get(ip) ?? []).filter(x => t - x < TTL_MS);
      if (recent.length >= PER_IP) return null;
      let total = body.length;
      for (const f of files.values()) total += f.body.length;
      if (total > MAX_TOTAL) return null;
      recent.push(t); uploads.set(ip, recent);
      const token = randomBytes(18).toString('base64url');
      files.set(token, { name, type, body, until: t + TTL_MS });
      return token;
    },
    get(token) { sweep(); return files.get(token) ?? null; },
  };
}

/** Safe file name for the header and URL: no path, no quotes or control characters. */
export function cleanName(raw) {
  const n = String(raw ?? '').normalize('NFC').replace(/[\\/:*?"<>|\x00-\x1f]+/g, '_').trim();
  // cut by characters, not UTF-16 units (half an emoji made encodeURIComponent throw), keeping the extension
  const ext = /\.\w{1,8}$/.exec(n)?.[0] ?? '';
  const chars = Array.from(ext ? n.slice(0, -ext.length) : n);
  return (chars.length + ext.length > 120 ? chars.slice(0, 120 - ext.length).join('') + ext : n) || 'datei';
}

/** The files the app builds, by extension; the type served comes from here, never from the upload. */
export const FILE_TYPES = {
  pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml',
  json: 'application/json', geojson: 'application/geo+json', csv: 'text/csv', ics: 'text/calendar', txt: 'text/plain', md: 'text/markdown',
  html: 'text/html', gpkg: 'application/geopackage+sqlite3', zip: 'application/zip', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  mp4: 'video/mp4', webm: 'video/webm',
};
/** The type to serve a file with, or null when it is none of the app's (the extension decides; a declared type must not contradict it). */
export function fileType(name, declared = '') {
  const t = FILE_TYPES[/\.(\w{1,8})$/.exec(name)?.[1]?.toLowerCase() ?? ''];
  if (!t) return null;
  const d = String(declared).split(';')[0].trim().toLowerCase();
  const fits = !d || d === 'application/octet-stream' || d === t || (t.endsWith('json') && /json$/.test(d)) || (t.startsWith('text/') && d.startsWith('text/'));
  return fits ? t : null;
}

/** POST /api/datei (body = file, ?name=) → { url }; GET /api/datei/<token>/<name> → the file. True when handled.
 *  Uploads only with a login (`loggedIn(req)`) and only of the app's file types. */
export function createDateiHandler({ store = createDateiStore(), isAllowedOrigin, clientIp, loggedIn = () => false, linkBase = '' }) {
  const json = (res, status, body) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); };
  return async function handle(req, res, url) {
    if (url.pathname === '/api/datei' && req.method === 'POST') {
      if (!isAllowedOrigin(req.headers.origin || null)) return json(res, 403, { error: 'origin' }), true;
      if (!loggedIn(req)) return json(res, 401, { error: 'login' }), true;
      const name = cleanName(url.searchParams.get('name'));
      const type = fileType(name, req.headers['content-type']);
      if (!type) return json(res, 415, { error: 'type' }), true;
      const chunks = []; let size = 0;
      for await (const c of req) { size += c.length; if (size > MAX_BYTES) return json(res, 413, { error: 'too-big' }), true; chunks.push(c); }
      const token = store.put(clientIp(req), name, type, Buffer.concat(chunks));
      if (!token) return json(res, 429, { error: 'limit' }), true;
      return json(res, 200, { url: `${linkBase}/api/datei/${token}/${encodeURIComponent(name)}` }), true;
    }
    const m = /^\/api\/datei\/([\w-]{20,40})(?:\/|$)/.exec(url.pathname);
    if (m && (req.method === 'GET' || req.method === 'HEAD')) {
      const f = store.get(m[1]);
      if (!f) return json(res, 404, { error: 'gone' }), true;
      res.writeHead(200, {
        'Content-Type': f.type, 'Content-Length': f.body.length, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': 'sandbox', // an SVG or HTML opened from here runs nothing
        'Content-Disposition': `attachment; filename="${f.name.replace(/[^\x20-\x7e]/g, '_')}"; filename*=UTF-8''${encodeURIComponent(f.name)}`,
      });
      return res.end(req.method === 'HEAD' ? undefined : f.body), true;
    }
    return false;
  };
}
