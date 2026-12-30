// Blank aerial photo tiles (#957): a survey office's service now and then answers a tile with an empty picture (all white
// or see-through, status 200) instead of the photo. Our nginx cache kept it 30 days and the browser a week, so the
// aerial photo stayed white in places. A tile that looks blank is fetched once more past both caches; nginx stores the
// new answer in place of the blank one (header X-Tile-Refresh, see server/nginx/permadesignkit.org.conf). Still blank:
// the caller shows the coarse picture, as for a tile that failed (#1110: a service answered blank for hours).

/** RGBA pixels that are all see-through, or all white. */
export function blankPixels(d: Uint8ClampedArray): boolean {
  if (d.length < 4) return false;
  let clear = true, white = true;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] >= 8) clear = false;
    if (d[i] < 250 || d[i + 1] < 250 || d[i + 2] < 250 || d[i + 3] < 250) white = false;
    if (!clear && !white) return false;
  }
  return true;
}

let probe: CanvasRenderingContext2D | null | undefined;
/** True for a loaded picture that is blank (looked at in 16 × 16 cells). */
export function isBlankTile(img: CanvasImageSource): boolean {
  try {
    probe ??= Object.assign(document.createElement('canvas'), { width: 16, height: 16 }).getContext('2d', { willReadFrequently: true });
    if (!probe) return false;
    probe.clearRect(0, 0, 16, 16);
    probe.drawImage(img, 0, 0, 16, 16);
    return blankPixels(probe.getImageData(0, 0, 16, 16).data);
  } catch { return false; } // not decoded, or from another origin
}

const MEMO = 'pdk-tile-refresh', HOUR = 36e5;
/** Each tile is fetched again at most once an hour per browser: tiles outside a service's area are blank for good. */
function triedRecently(key: string): boolean {
  let memo: Record<string, number> = {};
  try { memo = JSON.parse(localStorage.getItem(MEMO) ?? '{}'); } catch { /* none yet */ }
  const now = Date.now();
  if (now - (memo[key] ?? 0) < HOUR) return true;
  memo[key] = now;
  const keep = Object.entries(memo).filter(([, t]) => now - t < HOUR).sort((a, b) => b[1] - a[1]).slice(0, 500);
  try { localStorage.setItem(MEMO, JSON.stringify(Object.fromEntries(keep))); } catch { /* private mode */ }
  return false;
}

/** Per tile: the running fetch, or the picture it brought – 2D, 3D and a view built again all get the same one. */
const fetched = new Map<string, Promise<string | null>>();

/** Fetches a blank aerial tile of our cache (/geo/ortho/) once more past nginx's and the browser's cache. An object URL
 *  of the new picture, or null: not one of ours, tried within the hour, blank again or failed. */
export function refreshBlankTile(url: string): Promise<string | null> {
  let u: URL;
  try { u = new URL(url, location.href); } catch { return Promise.resolve(null); }
  const key = u.pathname + u.search;
  const known = fetched.get(key);
  if (known) return known;
  if (u.origin !== location.origin || !u.pathname.startsWith('/geo/ortho/') || triedRecently(key)) return Promise.resolve(null);
  const p = load(u).then(r => { if (!r) fetched.delete(key); return r; });
  fetched.set(key, p);
  return p;
}
async function load(u: URL): Promise<string | null> {
  try {
    const r = await fetch(u, { cache: 'reload', headers: { 'X-Tile-Refresh': '1' } });
    if (!r.ok || !(r.headers.get('content-type') ?? '').startsWith('image/')) return null;
    const blob = await r.blob(), bmp = await createImageBitmap(blob);
    const blank = isBlankTile(bmp);
    bmp.close();
    // the URL lives as long as the page: only the few tiles that were blank get one
    return blank ? null : URL.createObjectURL(blob);
  } catch { return null; }
}
