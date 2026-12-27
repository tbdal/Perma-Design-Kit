import type { GardenPlan, GardenPlanGeo } from './types';
import { tilesForRect, type PlanRect } from './gartenplan-geo';
import { SVG_UNITS_PER_METER } from './gartenplan-render';
import { orthoFor, ORTHO_SOURCES, type OrthoSource } from './ortho-sources';

// Map tile sources. Kept in one place so swapping a provider (e.g. the EOX
// satellite layer once its license for production use is settled, see
// ROADMAP "Karten") touches only this table.
export interface TileSource {
  url: string;           // {z}/{x}/{y} template, or a WMS GetMap URL with {bbox} (EPSG:3857)
  maxZoom: number;       // highest zoom actually served
  attributionHtml: string;
  /** Below minZoom tiles come from `fallback` (WMS orthophotos render
   *  nothing at overview scales). */
  minZoom?: number;
  fallback?: TileSource;
  /** Region of an official aerial-photo service (for "service not answering"). */
  region?: Record<'de' | 'en', string>;
  /** WMS layers the service draws only between these scale denominators (e.g. parcels up to 1:5000): the 256-px tile is
   *  requested with more (or fewer) pixels so the request's scale falls inside, and the browser fits it into the tile.
   *  Also for ArcGIS exports (size=256,256). */
  wmsScale?: { min?: number; max?: number };
}

export const OSM_TILES: TileSource = {
  url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  maxZoom: 19,
  attributionHtml: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
};

/** Sentinel-2 cloudless 2016 (10 m) — coarse context layer, shown only in the
 *  location dialog, never under the plan. EOX marks the 2016 layer (s2cloudless_3857)
 *  CC BY 4.0 in its WMTS capabilities (2018+ is CC BY-NC-SA). Not used in the PDF export (basemapSvgInline). */
export const S2_TILES: TileSource = {
  url: 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg',
  maxZoom: 14,
  attributionHtml: '<a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless – s2maps.eu</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016), <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>',
};

const HALF_WORLD = 20037508.342789244;

export function tileUrl(src: TileSource, z: number, x: number, y: number): string {
  if (src.fallback && src.minZoom !== undefined && z < src.minZoom) return tileUrl(src.fallback, z, x, y);
  if (src.url.includes('{bbox}')) {
    const s = (2 * HALF_WORLD) / 2 ** z;
    const bbox = [-HALF_WORLD + x * s, HALF_WORLD - (y + 1) * s, -HALF_WORLD + (x + 1) * s, HALF_WORLD - y * s];
    const url = src.url.replace('{bbox}', bbox.map(v => v.toFixed(2)).join(','));
    if (!src.wmsScale) return url;
    const px = wmsTilePx(s, src.wmsScale);
    return px === 256 ? url : url.replace(/WIDTH(=|%3D)256(&|%26)HEIGHT(=|%3D)256/, `WIDTH$1${px}$2HEIGHT$3${px}`).replace(/size(=|%3D)256(,|%2C)256/, `size$1${px}$2${px}`);
  }
  return src.url.replace('{z}', String(z)).replace('{x}', String(x)).replace('{y}', String(y));
}

/** Pixels for a WMS tile `tileM` metres wide (EPSG:3857) so its scale (OGC: 0.28 mm per pixel) lies in `range`;
 *  256 when that is already so or nothing between 1 and 2048 px reaches it. Few pixels serve coarse maps that a
 *  service draws only zoomed out (e.g. 1 : 1 000 000 rasters up to 1 : 100 000). */
export function wmsTilePx(tileM: number, range: { min?: number; max?: number }): number {
  const fits = (px: number) => { const sc = tileM / px / 0.00028; return (!range.max || sc <= range.max) && (!range.min || sc >= range.min); };
  return [256, 512, 1024, 2048, 128, 64, 32, 16, 8, 4, 2, 1].find(fits) ?? 256;
}

/** Replacement for a tile of an aerial-photo service that failed to load
 *  (service down, 403 …): coarse satellite up to its zoom, OSM beyond. */
export function fallbackTileUrl(src: TileSource, z: number, x: number, y: number): string | null {
  if (!src.fallback) return null;
  if (z <= S2_TILES.maxZoom) return tileUrl(S2_TILES, z, x, y);
  return z <= OSM_TILES.maxZoom ? tileUrl(OSM_TILES, z, x, y) : null;
}
export const FALLBACK_ATTRIBUTION = 'Ersatz: ' + OSM_TILES.attributionHtml;

/** The aerial photo tile URL through our own server cache (/geo/ortho/<id>/…, see the nginx
 *  config): the survey offices send no caching headers, so every visit loaded every tile again. */
export function orthoProxyUrl(o: Pick<OrthoSource, 'id' | 'url' | 'direct'>): string {
  if (o.direct) return o.url;
  const m = /^https:\/\/[^/]+(\/.*)$/.exec(o.url);
  return m ? `/geo/ortho/${o.id}${m[1]}` : o.url;
}

export function orthoTiles(o: OrthoSource): TileSource {
  return {
    url: orthoProxyUrl(o), maxZoom: o.maxZoom, minZoom: o.minZoom, fallback: S2_TILES, region: o.region,
    // Short credit for the overview fallback; the full one shows with 'sat'.
    attributionHtml: o.attributionHtml.replace('{YEAR}', String(new Date().getFullYear()))
      + ' · Übersicht: <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> (EOX, Copernicus)',
  };
}

/** Tile source for a geo-referenced plan's background; null for 'none'.
 *  'ortho' falls back to the coarse satellite layer outside all coverages. */
export function sourceForGeo(geo: GardenPlanGeo | null | undefined): TileSource | null {
  if (!geo || geo.basemap === 'none') return null;
  if (geo.basemap === 'extra') return extraTiles.base ?? OSM_TILES;
  if (geo.basemap === 'ortho') {
    const o = orthoFor(geo.lat, geo.lon);
    return o ? orthoTiles(o) : S2_TILES;
  }
  if (geo.basemap === 'mapbox') { const mb = ORTHO_SOURCES.find(s => s.id === 'mb'); return mb ? orthoTiles(mb) : S2_TILES; }
  return geo.basemap === 'sat' ? S2_TILES : OSM_TILES;
}

/** Tile layers a module sets for the open plan (expert-api setExtraTiles): `base` for the background 'extra',
 *  `overlays` drawn over the background in 2D (and in its PDF), each with its own opacity. */
export type OverlayTiles = TileSource & { opacity: number };
let extraTiles: { base: TileSource | null; overlays: OverlayTiles[] } = { base: null, overlays: [] };
export function setExtraTiles(base: TileSource | null, overlays: OverlayTiles[]): void { extraTiles = { base, overlays }; }

export function hasBasemap(plan: GardenPlan): boolean {
  return !!plan.geo && plan.geo.basemap !== 'none';
}

function sourceFor(plan: GardenPlan): TileSource {
  return sourceForGeo(plan.geo) ?? OSM_TILES;
}

const LICENCE_PAGE = /openstreetmap\.org\/copyright|govdata\.de\/dl-de|creativecommons\.org\/|\/\/doi\.org\//;
/** Attribution HTML as plain text for PDF and pictures: a link cannot be followed there, so the licence pages it
 *  pointed to are written out (once each) – ODbL, dl-de/by and CC BY ask for the address. Other links lose it. */
export function creditText(html: string): string {
  const seen = new Set<string>();
  return html.replace(/<a\b[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, (_, href: string, text: string) => {
    const url = href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
    if (!LICENCE_PAGE.test(href) || seen.has(url)) return text;
    seen.add(url);
    return `${text} (${url})`;
  }).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

/** Words of `text` in lines that each still satisfy `fits` (a single longer word keeps its own line). */
export function wrapWords(text: string, fits: (line: string) => boolean): string[] {
  const lines: string[] = [];
  let line = '';
  for (const w of text.split(' ')) {
    const next = line ? `${line} ${w}` : w;
    if (line && !fits(next)) { lines.push(line); line = w; } else line = next;
  }
  return line ? [...lines, line] : lines;
}

/** Credits as a light strip along the bottom of a picture (3D picture, film); `dpr` scales the 10 px text. */
export function drawCreditStrip(ctx: CanvasRenderingContext2D, credits: string, dpr: number): void {
  if (!credits) return;
  const { width, height } = ctx.canvas, lh = 13 * dpr;
  ctx.font = `400 ${Math.round(10 * dpr)}px system-ui, sans-serif`;
  ctx.textBaseline = 'middle';
  const lines = wrapWords(credits, l => ctx.measureText(l).width <= width - 16 * dpr);
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fillRect(0, height - lines.length * lh - 6 * dpr, width, lines.length * lh + 6 * dpr);
  ctx.fillStyle = '#44403c';
  lines.forEach((l, i) => ctx.fillText(l, 8 * dpr, height - (lines.length - i) * lh + lh / 2 - 3 * dpr));
}

/** Attribution HTML for the plan's current background, '' without one. */
export function basemapAttribution(plan: GardenPlan): string {
  const over = plan.geo ? extraTiles.overlays.map(o => o.attributionHtml) : [];
  return [hasBasemap(plan) ? sourceFor(plan).attributionHtml : '', ...over].filter((a, i, all) => a && all.indexOf(a) === i).join(' · ');
}

/** Map tiles (OSM or coarse satellite) for the visible rectangle `view` (plan
 *  meters — may reach beyond the plan when zoomed out, so the surroundings
 *  show too). Tiles are laid out in the local east/south frame and the group
 *  is turned by rotate(−θ) — exactly the ENU → plan mapping of
 *  gartenplan-geo.ts with SVG's y-down axis. `screenMPerPx` = ground meters
 *  per device pixel on screen; `maxTiles` see maxTilesForScreen(). */
export function basemapSvg(plan: GardenPlan, view: PlanRect, screenMPerPx: number, maxTiles?: number): string {
  const geo = plan.geo;
  if (!geo) return '';
  const u = SVG_UNITS_PER_METER;
  const layer = (src: TileSource, opacity: number, overlay = false) => {
    const tiles = tilesForRect(view, geo, screenMPerPx, src.maxZoom, maxTiles);
    // A hair of overlap hides the anti-aliasing seams between rotated tiles.
    const images = tiles.map(t => {
      const size = t.sizeM * u * 1.003;
      // & escaped: the PDF reads this markup as XML, where a WMS address with bare & breaks the whole drawing (#1088)
      const esc = (s: string) => s.replace(/&(?!amp;)/g, '&amp;');
      const fb = esc(fallbackTileUrl(src, t.z, t.x, t.y) ?? '');
      const url = esc(tileUrl(src, t.z, t.x, t.y));
      // data-k: identifies the tile (source, z/x/y), so a redraw can keep the element that already has the picture.
      // crossorigin like the 3D ground's texture loader: one browser-cache entry serves both (Firefox keeps them apart otherwise).
      return `<image href="${url}"${fb ? ` data-fallback="${fb}"` : ''} x="${t.eM * u}" y="${t.sM * u}" width="${size}" height="${size}" preserveAspectRatio="none" data-k="${url}" crossorigin="anonymous"/>`;
    }).join('');
    // data-overlay: the background's opacity slider leaves these alone.
    return `<g opacity="${opacity}"${overlay ? ' data-overlay=""' : ''} pointer-events="none"><g transform="rotate(${-geo.rotationDeg})">${images}</g></g>`;
  };
  return (geo.basemap === 'none' ? '' : layer(sourceFor(plan), geo.opacity)) + extraTiles.overlays.map(o => layer(o, o.opacity, true)).join('');
}

/** Same as basemapSvg() for the plan area, with every tile embedded as a data
 *  URL — needed for the PDF, because an SVG rasterized via <img> never loads
 *  external images. Tiles that can't be fetched (offline, no CORS) are left
 *  out; their number is returned. */
export async function basemapSvgInline(plan: GardenPlan, mPerPx: number): Promise<{ svg: string; total: number; failed: number; osm: boolean; mapboxReplaced?: boolean }> {
  // Mapbox may not be printed (Product Terms 1.7: print rights only for Mapbox Streets): the PDF gets the OSM map instead.
  const mapboxReplaced = !!plan.geo && !!sourceForGeo(plan.geo)?.url.includes('api.mapbox.com');
  if (mapboxReplaced) plan = { ...plan, geo: { ...plan.geo!, basemap: 'osm' } };
  const raw = basemapSvg(plan, { minX: 0, minY: 0, maxX: plan.areaWidthM, maxY: plan.areaHeightM }, mPerPx);
  if (!raw) return { svg: '', total: 0, failed: 0, osm: false };
  const decode = (s: string) => s.replace(/&amp;/g, '&');
  const toDataUrl = async (url: string) => {
    const res = await fetch(url, { mode: 'cors' });
    if (!res.ok) throw new Error(String(res.status));
    const blob = await res.blob();
    return await new Promise<string>((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result));
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
  };
  const tags = [...raw.matchAll(/<image href="([^"]+)"(?: data-fallback="([^"]+)")?([^>]*)\/>/g)];
  // EOX tiles (coarse satellite, also as fallback) are never embedded in the export: they may be handed on commercially.
  const eox = (u?: string) => !!u && u.includes('tiles.maps.eox.at');
  if (tags.every(m => eox(m[1]))) return { svg: '', total: 0, failed: 0, osm: false };
  let failed = 0, osm = false;
  const out = await Promise.all(tags.map(async m => {
    for (const u of [m[1], m[2]].filter(u => u && !eox(u)) as string[]) {
      try { const img = `<image href="${await toDataUrl(decode(u))}"${m[3]}/>`; if (u.includes('tile.openstreetmap.org')) osm = true; return img; } catch { /* next */ }
    }
    failed++;
    return '';
  }));
  let i = 0;
  const svg = raw.replace(/<image [^>]*\/>/g, () => out[i++] ?? '');
  return { svg, total: tags.length, failed, osm, mapboxReplaced };
}
