import { describe, expect, it } from 'vitest';
import { Readable } from 'node:stream';
import { cleanName, createDateiHandler, createDateiStore, fileType, TTL_MS } from '../server/datei.mjs';

function call(handle: (req: any, res: any, url: URL) => Promise<boolean>, method: string, path: string, body?: Buffer, headers: Record<string, string> = {}) {
  const req = Object.assign(Readable.from(body ? [body] : []), { method, headers });
  const out: { status?: number; headers?: Record<string, unknown>; body?: Buffer | string } = {};
  const res = { writeHead: (s: number, h: Record<string, unknown>) => { out.status = s; out.headers = h; }, end: (b?: Buffer | string) => { out.body = b; } };
  return handle(req, res, new URL(path, 'http://x')).then(handled => ({ handled, ...out }));
}

describe('file relay (#739)', () => {
  it('uploads, hands out an attachment link, forgets it after the TTL', async () => {
    let t = 0;
    const store = createDateiStore({ now: () => t });
    const handle = createDateiHandler({ store, isAllowedOrigin: () => true, clientIp: () => '1.2.3.4', loggedIn: () => true });
    const up = await call(handle, 'POST', '/api/datei?name=Hof%20Lindenau.pdf', Buffer.from('%PDF-1'), { 'content-type': 'application/pdf' });
    const { url } = JSON.parse(String(up.body));
    expect(url).toMatch(/^\/api\/datei\/[\w-]{24}\/Hof%20Lindenau\.pdf$/);
    const got = await call(handle, 'GET', url);
    expect(got.status).toBe(200);
    expect(String(got.body)).toBe('%PDF-1');
    expect(got.headers!['Content-Type']).toBe('application/pdf');
    expect(String(got.headers!['Content-Disposition'])).toMatch(/^attachment; filename="Hof Lindenau\.pdf"/);
    t += TTL_MS;
    expect((await call(handle, 'GET', url)).status).toBe(404);
    const far = createDateiHandler({ isAllowedOrigin: () => true, clientIp: () => 'y', loggedIn: () => true, linkBase: 'https://files.example/dev' });
    expect(JSON.parse(String((await call(far, 'POST', '/api/datei?name=a.pdf', Buffer.from('a'))).body)).url).toMatch(/^https:\/\/files\.example\/dev\/api\/datei\/[\w-]{24}\/a\.pdf$/);
  });
  it('refuses foreign origins, uploads without a login, files the app does not make, too many uploads', async () => {
    const no = createDateiHandler({ isAllowedOrigin: () => false, clientIp: () => 'x', loggedIn: () => true });
    expect((await call(no, 'POST', '/api/datei?name=a.pdf', Buffer.from('a'), { origin: 'https://evil' })).status).toBe(403);
    const anon = createDateiHandler({ isAllowedOrigin: () => true, clientIp: () => 'x' });
    expect((await call(anon, 'POST', '/api/datei?name=a.pdf', Buffer.from('a'))).status).toBe(401);
    const store = createDateiStore();
    const handle = createDateiHandler({ store, isAllowedOrigin: () => true, clientIp: () => 'x', loggedIn: () => true });
    expect((await call(handle, 'POST', '/api/datei?name=setup.exe', Buffer.from('MZ'))).status).toBe(415);
    expect((await call(handle, 'POST', '/api/datei?name=a', Buffer.from('a'))).status).toBe(415);
    expect((await call(handle, 'POST', '/api/datei?name=bild.png', Buffer.from('<b>'), { 'content-type': 'text/html' })).status).toBe(415);
    // the type served comes from the extension; an HTML or SVG file is sandboxed besides being an attachment
    const r = await call(handle, 'POST', '/api/datei?name=a.html', Buffer.from('<b>'), { 'content-type': 'text/html; charset=utf-8' });
    const got = await call(handle, 'GET', JSON.parse(String(r.body)).url);
    expect(got.headers!['Content-Type']).toBe('text/html');
    expect(got.headers!['Content-Security-Policy']).toBe('sandbox');
    for (let i = 1; i < 20; i++) expect(store.put('x', 'a', 'text/plain', Buffer.from('a'))).toBeTruthy();
    expect((await call(handle, 'POST', '/api/datei?name=a.pdf', Buffer.from('a'))).status).toBe(429);
    expect((await call(handle, 'GET', '/api/plant-proxy')).handled).toBe(false);
  });
  it('the app\'s file types by extension; a declared type must fit', () => {
    expect(fileType('Plan.PDF')).toBe('application/pdf');
    expect(fileType('x.geojson', 'application/json')).toBe('application/geo+json');
    expect(fileType('x.csv', 'text/plain;charset=utf-8')).toBe('text/csv');
    expect(fileType('flug.mp4', 'video/mp4')).toBe('video/mp4');
    expect(fileType('x.pdf', 'image/png')).toBeNull();
    expect(fileType('x.exe')).toBeNull();
    expect(fileType('pdf')).toBeNull();
  });
  it('cleans names for the header', () => {
    expect(cleanName('../a"b\n.pdf')).toBe('.._a_b_.pdf');
    expect(cleanName('')).toBe('datei');
    // a long name keeps its extension and is never cut inside an emoji (encodeURIComponent threw on half of one)
    const long = cleanName(`${'a'.repeat(119)}🌳 Plan.pdf`);
    expect(long.endsWith('.pdf')).toBe(true);
    expect(Array.from(long)).toHaveLength(120);
    expect(() => encodeURIComponent(cleanName(`${'a'.repeat(119)}🌳`))).not.toThrow();
  });
  it('counts an IPv6 /64 as one address', () => {
    const store = createDateiStore();
    for (let i = 0; i < 20; i++) expect(store.put(`2001:db8:1:2::${i + 1}`, 'a', 'text/plain', Buffer.from('a'))).not.toBeNull();
    expect(store.put('2001:db8:1:2::ffff', 'a', 'text/plain', Buffer.from('a'))).toBeNull();
    expect(store.put('2001:db8:1:3::1', 'a', 'text/plain', Buffer.from('a'))).not.toBeNull();
  });
});
