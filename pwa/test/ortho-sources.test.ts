import { describe, it, expect } from 'vitest';
import { orthoFor, ORTHO_SOURCES } from '../src/lib/ortho-sources';
import { tileUrl, sourceForGeo, S2_TILES, OSM_TILES, orthoProxyUrl, setExtraTiles, basemapSvg, basemapAttribution, creditText, wrapWords } from '../src/lib/gartenplan-background';

describe('orthophoto sources', () => {
  it('picks the service of the state / country a garden lies in', () => {
    const cases: [number, number, string | null][] = [
      [48.1372, 11.5756, 'by'],  // München
      [48.7758, 9.1829, 'bw'],   // Stuttgart
      [52.52, 13.405, 'bb'],     // Berlin (BB/BE service)
      [50.1109, 8.6821, 'he'],   // Frankfurt
      [51.2277, 6.7735, 'nw'],   // Düsseldorf
      [51.0504, 13.7373, 'sn'],  // Dresden
      [54.3233, 10.1228, 'sh'],  // Kiel
      [49.8105, 9.9195, 'by'],   // Würzburg
      [48.2082, 16.3738, 'at'],  // Wien
      [46.948, 7.4474, 'ch'],    // Bern
      [52.3676, 4.9041, 'nl'],   // Amsterdam
      [53.0758, 8.8072, 'hb'],   // Bremen (inside the Niedersachsen outline)
      [53.5396, 8.5809, 'hb'],   // Bremerhaven
      [52.3759, 9.732, 'ni'],    // Hannover
      [53.5511, 9.9937, 'hh'],   // Hamburg (pinned to the LGV's 2026 flight)
      [48.8566, 2.3522, null],   // Paris
    ];
    for (const [lat, lon, id] of cases) expect(orthoFor(lat, lon)?.id ?? null, `${lat},${lon}`).toBe(id);
  });

  it('offers Mapbox satellite worldwide after the official photos, only while its feature is on', () => {
    expect(orthoFor(50.4437, -3.7, () => true)?.id).toBe('mb');   // Dartington
    expect(orthoFor(50.4437, -3.7, () => false)).toBeNull();
    expect(orthoFor(48.8566, 2.3522, () => true)?.id).toBe('mb'); // Paris: no official photo
    expect(orthoFor(48.1372, 11.5756, () => true)?.id).toBe('by'); // the official photo wins where it exists
    // Mapbox terms: straight from api.mapbox.com, never through our cache, with logo and "Improve this map"
    const mb = ORTHO_SOURCES.find(o => o.id === 'mb')!;
    expect(orthoProxyUrl(mb)).toMatch(/^https:\/\/api\.mapbox\.com\/.*\?access_token=/);
    expect(mb.attributionHtml).toContain('mapbox-logo.svg');
    expect(mb.attributionHtml).toContain('https://www.mapbox.com/map-feedback/');
  });

  it('has an attribution and coverage for every source', () => {
    for (const s of ORTHO_SOURCES) {
      expect(s.attributionHtml.length).toBeGreaterThan(5);
      expect(s.coverage.length).toBeGreaterThan(0);
      expect(s.url.startsWith('https://')).toBe(true);
    }
  });

  it('fills a web-mercator bbox into WMS templates', () => {
    const u = tileUrl({ url: 'https://x/wms?BBOX={bbox}', maxZoom: 19, attributionHtml: '' }, 1, 1, 0);
    expect(u).toBe('https://x/wms?BBOX=0.00,0.00,20037508.34,20037508.34');
    expect(tileUrl(OSM_TILES, 3, 4, 5)).toBe('https://tile.openstreetmap.org/3/4/5.png');
  });

  it('falls back to the coarse satellite layer outside all coverages', () => {
    const geo = { lat: 48.8566, lon: 2.3522, rotationDeg: 0, basemap: 'ortho' as const, opacity: 1 };
    expect(sourceForGeo(geo)).toBe(S2_TILES);
    expect(sourceForGeo({ ...geo, lat: 48.1372, lon: 11.5756 })?.url).toBe('/geo/ortho/by/od/wms/dop/v1/dop40?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=by_dop40c&STYLES=&FORMAT=image/jpeg&CRS=EPSG:3857&WIDTH=256&HEIGHT=256&BBOX={bbox}');
    expect(sourceForGeo({ ...geo, basemap: 'none' })).toBeNull();
  });
});

describe('tile layers set by a module', () => {
  const geo = { lat: 51.5, lon: 11.9, rotationDeg: 0, basemap: 'extra' as const, opacity: 0.6 };
  const plan = { geo, areaWidthM: 30, areaHeightM: 20 } as unknown as import('../src/lib/types').GardenPlan;
  const view = { minX: 0, minY: 0, maxX: 30, maxY: 20 };
  const tk = { url: 'https://tk/wms?BBOX={bbox}', maxZoom: 18, attributionHtml: 'TK' };
  const alkis = { url: 'https://alkis/wms?BBOX={bbox}', maxZoom: 19, attributionHtml: 'ALKIS', opacity: 0.8 };
  it("'extra' shows the module's background, OSM without one; overlays draw over any background", () => {
    setExtraTiles(null, []);
    expect(sourceForGeo(geo)).toBe(OSM_TILES);
    setExtraTiles(tk, [alkis]);
    expect(sourceForGeo(geo)).toBe(tk);
    const svg = basemapSvg(plan, view, 0.05);
    expect(svg.indexOf('https://tk/')).toBeGreaterThan(-1);
    expect(svg.indexOf('https://alkis/')).toBeGreaterThan(svg.indexOf('https://tk/'));
    expect(svg).toContain('opacity="0.8"');
    expect(basemapAttribution(plan)).toBe('TK · ALKIS');
    // no background, overlay only
    const none = { ...plan, geo: { ...geo, basemap: 'none' as const } };
    expect(basemapSvg(none, view, 0.05)).toContain('https://alkis/');
    expect(basemapSvg(none, view, 0.05)).not.toContain('https://tk/');
    setExtraTiles(null, []);
    expect(basemapSvg(none, view, 0.05)).toBe('');
  });
});

describe('aerial photos through the own cache', () => {
  it('turns each service URL into /geo/ortho/<id>/<path and query>', async () => {
    const { orthoProxyUrl } = await import('../src/lib/gartenplan-background');
    const { ORTHO_SOURCES } = await import('../src/lib/ortho-sources');
    for (const o of ORTHO_SOURCES.filter(o => !o.direct)) expect(orthoProxyUrl(o)).toMatch(new RegExp(`^/geo/ortho/${o.id}/`));
    expect(orthoProxyUrl({ id: 'ch', url: 'https://wmts.geo.admin.ch/1.0.0/x/{z}/{x}/{y}.jpeg' })).toBe('/geo/ortho/ch/1.0.0/x/{z}/{x}/{y}.jpeg');
  });
});

describe('nginx cache knows every aerial photo service', () => {
  it('has a map entry id → host for each source', async () => {
    const { readFileSync } = await import('node:fs');
    const conf = readFileSync(new URL('../server/nginx/permadesignkit.org.conf', import.meta.url), 'utf8');
    const { ORTHO_SOURCES } = await import('../src/lib/ortho-sources');
    for (const o of ORTHO_SOURCES.filter(o => !o.direct)) {
      const host = new URL(o.url.replace(/\{[a-z]+\}/g, '0')).host;
      expect(conf).toMatch(new RegExp(`\\n\\s+${o.id} ${host.replace(/\./g, '\\.')};`));
    }
  });

  it('has a kept-alive upstream with the same host for each source', async () => {
    const { readFileSync } = await import('node:fs');
    const conf = readFileSync(new URL('../server/nginx/permadesignkit.org.conf', import.meta.url), 'utf8');
    const { ORTHO_SOURCES } = await import('../src/lib/ortho-sources');
    for (const o of ORTHO_SOURCES.filter(o => !o.direct)) {
      const host = new URL(o.url.replace(/\{[a-z]+\}/g, '0')).host;
      expect(conf).toContain(`upstream pdk_ortho_${o.id} { zone pdk_ortho_${o.id} 64k; resolver 127.0.0.53 valid=300s; server ${host}:443 resolve; keepalive 8; }`);
    }
  });
});

describe('credits in PDFs and pictures (#636)', () => {
  it('writes the licence addresses out, once each, and drops other links', () => {
    expect(creditText(OSM_TILES.attributionHtml)).toBe('© OpenStreetMap (openstreetmap.org/copyright)');
    const by = '<a href="https://www.govdata.de/dl-de/by-2-0">dl-de/by-2-0</a>';
    expect(creditText(`© <a href="https://x.de">Amt A&amp;B</a>, ${by} · © C, ${by}`)).toBe('© Amt A&B, dl-de/by-2-0 (govdata.de/dl-de/by-2-0) · © C, dl-de/by-2-0');
  });
  it('wraps words without losing any', () => {
    expect(wrapWords('aa bb cc dddddddd e', l => l.length <= 5)).toEqual(['aa bb', 'cc', 'dddddddd', 'e']);
  });
});

it('the background is valid XML with WMS tiles too: no bare & (plan PDF, #1088)', () => {
  const plan = { areaWidthM: 30, areaHeightM: 20, geo: { lat: 53.55, lon: 10, rotationDeg: 0, basemap: 'ortho', opacity: 1 } } as unknown as Parameters<typeof basemapSvg>[0];
  const svg = basemapSvg(plan, { minX: 0, minY: 0, maxX: 30, maxY: 20 }, 0.02);
  expect(svg).toContain('&amp;REQUEST=GetMap');
  expect(svg).not.toMatch(/&(?!amp;)/);
});
