import type { GardenPlanGeo } from './types';
import { planToLatLon, type PlanRect } from './gartenplan-geo';
import { cachedFetch, DAY_MS } from './geo-cache';

// Terrain for the garden plan: elevation from the open "Terrain Tiles"
// (Mapzen/Tilezen, hosted in the AWS open-data bucket, terrarium PNG encoding;
// our own server fetches and caches them, so the visitor's browser never talks
// to Amazon — see /geo/terrain/ in server/nginx/permadesignkit.org.conf; sources per tile — SRTM, EU-DEM,
// national models …). A regular grid of heights in plan meters is sampled
// once per plan and drives the 3D ground, contour lines and the slope /
// aspect read-out. Data is coarse (≈ 3–30 m), so it shows the lie of the
// land — slope and exposure — not individual bumps.

export const TERRAIN_URL = '/geo/terrain/{z}/{x}/{y}.png';
/** Credit of the Terrain Tiles; the wording for SRTM and EU-DEM is the one Tilezen asks for. `sources` = names from the tile headers. */
export function terrainCredit(sources: string[]): string {
  const say: Record<string, string> = {
    srtm: 'SRTM data courtesy of the U.S. Geological Survey',
    eudem: 'Produced using Copernicus data and information funded by the European Union - EU-DEM layers',
  };
  const names = sources.map(s => say[s] ?? s.replace(/[^\w .-]/g, ''));
  return `Höhen: Terrain Tiles (Mapzen/AWS)${names.length ? ` (${names.join(', ')})` : ''}`;
}
const TERRAIN_MAX_ZOOM = 15;

/** Terrarium encoding → meters above sea level. */
export function terrariumElevation(r: number, g: number, b: number): number {
  return r * 256 + g + b / 256 - 32768;
}

export interface ElevationGrid {
  minX: number; minY: number;  // plan meters of sample [0,0]
  cellM: number;
  nx: number; ny: number;      // samples per row / column
  heights: Float32Array;       // row-major, ny rows of nx values
  sources: string[];
  /** Set when an official 1 m model refined the grid (dgm.ts). */
  dgm?: { region: Record<'de' | 'en', string>; resolutionM: number; attributionHtml: string };
}

/** The finished grid of a plan (tiles decoded, resampled, refined with the 1 m model) as one cache entry (#588/#593):
 *  on a phone, building it again from cached tiles took 20 s on every opening of a big plan. */
export function gridToResponse(g: ElevationGrid): Response {
  const { heights, ...head } = g;
  const h = new TextEncoder().encode(JSON.stringify(head));
  const buf = new Uint8Array(4 + h.length + ((4 - (h.length % 4)) % 4) + heights.byteLength);
  new DataView(buf.buffer).setUint32(0, h.length);
  buf.set(h, 4);
  buf.set(new Uint8Array(heights.buffer, heights.byteOffset, heights.byteLength), buf.length - heights.byteLength);
  return new Response(buf, { headers: { 'Content-Type': 'application/octet-stream' } });
}
export async function gridFromResponse(res: Response): Promise<ElevationGrid> {
  const buf = await res.arrayBuffer();
  const n = new DataView(buf).getUint32(0);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))) as Omit<ElevationGrid, 'heights'>;
  const start = 4 + n + ((4 - (n % 4)) % 4);
  if ((buf.byteLength - start) / 4 !== head.nx * head.ny) throw new Error('grid cache: wrong size');
  return { ...head, heights: new Float32Array(buf.slice(start)) };
}

/** Lowest and highest height of the grid. A loop on purpose: spreading a
 *  1-m grid of a big plan (> 100 000 values) into Math.min/max overflows the stack. */
export function gridRange(g: Pick<ElevationGrid, 'heights'>): { min: number; max: number } {
  let min = Infinity, max = -Infinity;
  for (const h of g.heights) { if (h < min) min = h; if (h > max) max = h; }
  return { min, max };
}

/** The part of a grid inside a plan-metre box (plus the cells around its edge): finer contours near the plan
 *  than the whole terrain allows (#1010). */
export function cropGrid(g: ElevationGrid, x0: number, y0: number, x1: number, y1: number): ElevationGrid {
  const i0 = Math.max(0, Math.floor((x0 - g.minX) / g.cellM)), i1 = Math.min(g.nx - 1, Math.ceil((x1 - g.minX) / g.cellM));
  const j0 = Math.max(0, Math.floor((y0 - g.minY) / g.cellM)), j1 = Math.min(g.ny - 1, Math.ceil((y1 - g.minY) / g.cellM));
  const nx = Math.max(0, i1 - i0 + 1), ny = Math.max(0, j1 - j0 + 1), heights = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) heights.set(g.heights.subarray((j0 + j) * g.nx + i0, (j0 + j) * g.nx + i0 + nx), j * nx);
  return { ...g, minX: g.minX + i0 * g.cellM, minY: g.minY + j0 * g.cellM, nx, ny, heights };
}

/** Bilinear height at a plan point; clamped at the grid edge. */
export function sampleGrid(g: ElevationGrid, xM: number, yM: number): number {
  const fx = Math.min(g.nx - 1, Math.max(0, (xM - g.minX) / g.cellM));
  const fy = Math.min(g.ny - 1, Math.max(0, (yM - g.minY) / g.cellM));
  const x0 = Math.floor(fx), y0 = Math.floor(fy);
  const x1 = Math.min(g.nx - 1, x0 + 1), y1 = Math.min(g.ny - 1, y0 + 1);
  const tx = fx - x0, ty = fy - y0;
  const h = (x: number, y: number) => g.heights[y * g.nx + x];
  return (h(x0, y0) * (1 - tx) + h(x1, y0) * tx) * (1 - ty) + (h(x0, y1) * (1 - tx) + h(x1, y1) * tx) * ty;
}

export interface SlopeInfo {
  meanM: number; minM: number; maxM: number;
  slopeDeg: number;           // inclination of the best-fit plane
  aspectDeg: number | null;   // compass bearing the slope faces (downhill), null if ~flat
}

/** Best-fit plane (least squares) through all grid samples accepted by
 *  `inside` (e.g. the garden outline): mean/min/max height, slope, aspect.
 *  `rotationDeg` converts plan directions to compass bearings. */
export function slopeInfo(g: ElevationGrid, inside: (xM: number, yM: number) => boolean, rotationDeg = 0): SlopeInfo | null {
  let n = 0, sx = 0, sy = 0, sz = 0, sxx = 0, syy = 0, sxy = 0, sxz = 0, syz = 0, min = Infinity, max = -Infinity;
  for (let j = 0; j < g.ny; j++) for (let i = 0; i < g.nx; i++) {
    const x = g.minX + i * g.cellM, y = g.minY + j * g.cellM;
    if (!inside(x, y)) continue;
    const z = g.heights[j * g.nx + i];
    n++; sx += x; sy += y; sz += z; sxx += x * x; syy += y * y; sxy += x * y; sxz += x * z; syz += y * z;
    min = Math.min(min, z); max = Math.max(max, z);
  }
  if (n < 3) return null;
  // Solve [sxx sxy sx; sxy syy sy; sx sy n] · [a b c] = [sxz syz sz] (z = a·x + b·y + c)
  const m = [[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, n]], v = [sxz, syz, sz];
  const det = (q: number[][]) => q[0][0] * (q[1][1] * q[2][2] - q[1][2] * q[2][1]) - q[0][1] * (q[1][0] * q[2][2] - q[1][2] * q[2][0]) + q[0][2] * (q[1][0] * q[2][1] - q[1][1] * q[2][0]);
  const D = det(m);
  let a = 0, b = 0;
  if (Math.abs(D) > 1e-9) {
    a = det([[v[0], m[0][1], m[0][2]], [v[1], m[1][1], m[1][2]], [v[2], m[2][1], m[2][2]]]) / D;
    b = det([[m[0][0], v[0], m[0][2]], [m[1][0], v[1], m[1][2]], [m[2][0], v[2], m[2][2]]]) / D;
  }
  const grad = Math.hypot(a, b);
  const slopeDeg = Math.atan(grad) * 180 / Math.PI;
  // Downhill direction in plan coords is (−a, −b); plan −y is "up" = north at
  // rotation 0. Bearing = atan2(east, north).
  let aspectDeg: number | null = null;
  if (slopeDeg >= 0.5) {
    const dx = -a, dy = -b;                               // plan axes
    const t = rotationDeg * Math.PI / 180;
    const e = dx * Math.cos(t) - dy * Math.sin(t);        // plan → ENU (see gartenplan-geo planToEnu)
    const nn = -(dx * Math.sin(t) + dy * Math.cos(t));
    aspectDeg = ((Math.atan2(e, nn) * 180 / Math.PI) + 360) % 360;
  }
  return { meanM: sz / n, minM: min, maxM: max, slopeDeg, aspectDeg };
}

/** Contour lines (marching squares) at multiples of `intervalM`, as line
 *  segments in plan meters. */
export function contourSegments(g: ElevationGrid, intervalM: number): { level: number; seg: [number, number, number, number] }[] {
  const out: { level: number; seg: [number, number, number, number] }[] = [];
  let lo = Infinity, hi = -Infinity;
  for (const h of g.heights) { lo = Math.min(lo, h); hi = Math.max(hi, h); }
  const h = (i: number, j: number) => g.heights[j * g.nx + i];
  for (let level = Math.ceil(lo / intervalM) * intervalM; level <= hi; level += intervalM) {
    for (let j = 0; j < g.ny - 1; j++) for (let i = 0; i < g.nx - 1; i++) {
      const c = [h(i, j), h(i + 1, j), h(i + 1, j + 1), h(i, j + 1)];
      const pts: [number, number][] = [];
      const corners: [number, number][] = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
      for (let k = 0; k < 4; k++) {
        const a = c[k], b = c[(k + 1) % 4];
        if ((a < level) !== (b < level)) {
          const f = (level - a) / (b - a);
          const [x0, y0] = corners[k], [x1, y1] = corners[(k + 1) % 4];
          pts.push([g.minX + (x0 + (x1 - x0) * f) * g.cellM, g.minY + (y0 + (y1 - y0) * f) * g.cellM]);
        }
      }
      if (pts.length >= 2) out.push({ level, seg: [pts[0][0], pts[0][1], pts[1][0], pts[1][1]] });
      if (pts.length === 4) out.push({ level, seg: [pts[2][0], pts[2][1], pts[3][0], pts[3][1]] });
    }
  }
  return out;
}

/** Joins the cell segments of one level into polylines (#733): one `M` per line instead of per cell, so a large flat
 *  terrain gives a few hundred paths' worth of points instead of tens of thousands of separate strokes. Ends are
 *  matched to 1 mm (neighbouring cells compute their shared edge point in a different order). */
export function joinSegments(segs: [number, number, number, number][]): [number, number][][] {
  const key = (x: number, y: number) => `${Math.round(x * 1000)},${Math.round(y * 1000)}`;
  const at = new Map<string, number[]>();
  segs.forEach((s, i) => { for (const k of [key(s[0], s[1]), key(s[2], s[3])]) { const a = at.get(k); if (a) a.push(i); else at.set(k, [i]); } });
  const used = new Uint8Array(segs.length);
  const lines: [number, number][][] = [];
  // follow from the free end of segment i over (x, y) as long as an unused segment continues there
  const grow = (x: number, y: number, push: (p: [number, number]) => void) => {
    for (;;) {
      const next = at.get(key(x, y))?.find(j => !used[j]);
      if (next === undefined) return;
      used[next] = 1;
      const s = segs[next];
      [x, y] = key(s[0], s[1]) === key(x, y) ? [s[2], s[3]] : [s[0], s[1]];
      push([x, y]);
    }
  };
  for (let i = 0; i < segs.length; i++) {
    if (used[i]) continue;
    used[i] = 1;
    const s = segs[i];
    const tail: [number, number][] = [[s[0], s[1]], [s[2], s[3]]], head: [number, number][] = [];
    grow(s[2], s[3], p => tail.push(p));
    grow(s[0], s[1], p => head.push(p));
    lines.push(head.reverse().concat(tail));
  }
  return lines;
}

/** "Nice" contour interval for a height range (≈ 4–12 lines). */
export function contourInterval(rangeM: number): number {
  for (const s of [0.25, 0.5, 1, 2, 5, 10, 20, 50]) if (rangeM / s <= 12) return s;
  return 100;
}

// ── fetching (browser) ───────────────────────────────────────────────────
function lonLatToTileFloat(lat: number, lon: number, z: number): { x: number; y: number } {
  const n = 2 ** z, rad = lat * Math.PI / 180;
  return { x: (lon + 180) / 360 * n, y: (1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * n };
}

/** Loads terrain tiles covering `rect` (plan meters around the garden) and
 *  samples them on a grid with roughly `cellM` spacing. */
async function fetchTerrainTile(z: number, x: number, y: number): Promise<{ img: ImageData; sources: string[] }> {
  const url = TERRAIN_URL.replace('{z}', String(z)).replace('{x}', String(x)).replace('{y}', String(y));
  const res = await cachedFetch(url, 90 * DAY_MS, () => fetch(url));
  const sources = (res.headers.get('x-amz-meta-x-imagery-sources') ?? '').split(',').map(s => s.split('/')[0].trim()).filter(Boolean);
  const bmp = await createImageBitmap(await res.blob());
  const c = document.createElement('canvas');
  c.width = bmp.width; c.height = bmp.height;
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(bmp, 0, 0);
  return { img: ctx.getImageData(0, 0, c.width, c.height), sources };
}

/** Coarser terrain for the surroundings in 3D: terrarium tiles at a zoom
 *  matching the visible map, cached for the session. */
export class TerrainTileCache {
  private tiles = new Map<string, ImageData | null>();
  private pending = new Map<string, Promise<void>>();

  /** Picks the terrain zoom for a rect (≤ maxZoom, ≤ maxTiles tiles), loads it. */
  async ensureRect(geo: GardenPlanGeo, rect: PlanRect, maxZoom: number, maxTiles = 36): Promise<number> {
    const ll = [
      planToLatLon({ xM: rect.minX, yM: rect.minY }, geo), planToLatLon({ xM: rect.maxX, yM: rect.minY }, geo),
      planToLatLon({ xM: rect.maxX, yM: rect.maxY }, geo), planToLatLon({ xM: rect.minX, yM: rect.maxY }, geo),
    ];
    for (let z = Math.min(TERRAIN_MAX_ZOOM, Math.max(0, Math.round(maxZoom))); z >= 0; z--) {
      const c = ll.map(p => lonLatToTileFloat(p.lat, p.lon, z));
      const n = 2 ** z;
      const x0 = Math.max(0, Math.floor(Math.min(...c.map(q => q.x)))), x1 = Math.min(n - 1, Math.floor(Math.max(...c.map(q => q.x))));
      const y0 = Math.max(0, Math.floor(Math.min(...c.map(q => q.y)))), y1 = Math.min(n - 1, Math.floor(Math.max(...c.map(q => q.y))));
      if ((x1 - x0 + 1) * (y1 - y0 + 1) > maxTiles) continue;
      const jobs: Promise<void>[] = [];
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) jobs.push(this.load(z, x, y));
      await Promise.all(jobs);
      return z;
    }
    return 0;
  }

  private load(z: number, x: number, y: number): Promise<void> {
    const key = `${z}/${x}/${y}`;
    if (this.tiles.has(key)) return Promise.resolve();
    let p = this.pending.get(key);
    if (!p) {
      p = fetchTerrainTile(z, x, y)
        .then(t => { this.tiles.set(key, t.img); }, () => { this.tiles.set(key, null); })
        .finally(() => this.pending.delete(key));
      this.pending.set(key, p);
    }
    return p;
  }

  /** Bilinear elevation (m) at zoom z; null where no tile is loaded. */
  elevation(lat: number, lon: number, z: number): number | null {
    const t = lonLatToTileFloat(lat, lon, z);
    const gx = t.x * 256 - 0.5, gy = t.y * 256 - 0.5;
    const px = Math.floor(gx), py = Math.floor(gy);
    const at = (ix: number, iy: number): number | null => {
      const tx = Math.floor(ix / 256), ty = Math.floor(iy / 256);
      const img = this.tiles.get(`${z}/${tx}/${ty}`);
      if (!img) return null;
      const i = ((iy - ty * 256) * img.width + (ix - tx * 256)) * 4;
      return terrariumElevation(img.data[i], img.data[i + 1], img.data[i + 2]);
    };
    const a = at(px, py), b = at(px + 1, py), c = at(px, py + 1), d = at(px + 1, py + 1);
    const any = a ?? b ?? c ?? d;
    if (any === null) return null;
    const fx = gx - px, fy = gy - py;
    const [A, B, C, D] = [a ?? any, b ?? any, c ?? any, d ?? any];
    return (A * (1 - fx) + B * fx) * (1 - fy) + (C * (1 - fx) + D * fx) * fy;
  }
}

export const terrainTiles = new TerrainTileCache();

/** Samples per axis for a rect at `cellM`: one step for both axes (ElevationGrid has one cellM), so the
 *  last row/column may lie up to a cell beyond the rect. */
export function gridLayout(rect: PlanRect, cellM: number): { nx: number; ny: number; maxX: number; maxY: number } {
  const nx = Math.max(2, Math.ceil((rect.maxX - rect.minX) / cellM) + 1);
  const ny = Math.max(2, Math.ceil((rect.maxY - rect.minY) / cellM) + 1);
  return { nx, ny, maxX: rect.minX + (nx - 1) * cellM, maxY: rect.minY + (ny - 1) * cellM };
}

/** Tile range for a rect: the finest zoom (≤ 15) that needs at most 16 tiles, so big plans get coarser tiles instead of no terrain. */
export function terrainTileRange(geo: GardenPlanGeo, rect: PlanRect): { z: number; tx0: number; tx1: number; ty0: number; ty1: number } {
  const ll = [
    planToLatLon({ xM: rect.minX, yM: rect.minY }, geo), planToLatLon({ xM: rect.maxX, yM: rect.minY }, geo),
    planToLatLon({ xM: rect.maxX, yM: rect.maxY }, geo), planToLatLon({ xM: rect.minX, yM: rect.maxY }, geo),
  ];
  for (let z = TERRAIN_MAX_ZOOM; ; z--) {
    const c = ll.map(p => lonLatToTileFloat(p.lat, p.lon, z));
    const r = { z, tx0: Math.floor(Math.min(...c.map(q => q.x))), tx1: Math.floor(Math.max(...c.map(q => q.x))), ty0: Math.floor(Math.min(...c.map(q => q.y))), ty1: Math.floor(Math.max(...c.map(q => q.y))) };
    if (z === 0 || (r.tx1 - r.tx0 + 1) * (r.ty1 - r.ty0 + 1) <= 16) return r;
  }
}

export async function fetchElevationGrid(geo: GardenPlanGeo, plotRect: PlanRect, cellM: number): Promise<ElevationGrid> {
  const { nx, ny, maxX, maxY } = gridLayout(plotRect, cellM);
  const rect = { ...plotRect, maxX, maxY }; // tiles for the overshooting last row/column too
  const { z, tx0, tx1, ty0, ty1 } = terrainTileRange(geo, rect);

  const tiles = new Map<string, ImageData>();
  const sources = new Set<string>();
  await Promise.all([...Array(tx1 - tx0 + 1)].flatMap((_, i) => [...Array(ty1 - ty0 + 1)].map(async (_, j) => {
    const x = tx0 + i, y = ty0 + j;
    const t = await fetchTerrainTile(z, x, y);
    t.sources.forEach(s => sources.add(s));
    tiles.set(`${x}/${y}`, t.img);
  })));

  const elevAt = (lat: number, lon: number): number => {
    const t = lonLatToTileFloat(lat, lon, z);
    const px = (t.x - Math.floor(t.x)) * 256, py = (t.y - Math.floor(t.y)) * 256;
    const img = tiles.get(`${Math.floor(t.x)}/${Math.floor(t.y)}`);
    if (!img) return 0;
    const i = (Math.min(255, Math.floor(py)) * img.width + Math.min(255, Math.floor(px))) * 4;
    return terrariumElevation(img.data[i], img.data[i + 1], img.data[i + 2]);
  };

  const heights = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const ll = planToLatLon({ xM: rect.minX + i * cellM, yM: rect.minY + j * cellM }, geo);
    heights[j * nx + i] = elevAt(ll.lat, ll.lon);
  }
  // Light smoothing: the 8-bit terrarium steps and nearest-pixel sampling
  // would otherwise show as terraces.
  const sm = new Float32Array(heights);
  for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    let s = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) s += heights[(j + dj) * nx + i + di];
    sm[j * nx + i] = s / 9;
  }
  return { minX: rect.minX, minY: rect.minY, cellM, nx, ny, heights: sm, sources: [...sources] };
}
