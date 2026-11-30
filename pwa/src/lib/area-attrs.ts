// Attributes of an area beyond its outline (kind, official id, source, land use, free
// key/value data) as they travel in GeoJSON properties and through normalisation.
// Shared by the GeoJSON export/import and modules that read foreign geodata.
import type { GardenPlanArea } from './types';

export const MAX_DATEN = 200, MAX_DATEN_KEY = 60, MAX_DATEN_VALUE = 2000;
const LAND_USES = new Set(['acker', 'gruenland', 'dauerkultur', 'keine']);

/** Property names that describe the feature itself, never stored as data. */
export const RESERVED_PROPS = new Set(['pdk_type', 'pdk_id', 'name', 'color', 'colour', 'farbe', 'ebene', 'art', 'kennung', 'flstkennz', 'quelle', 'nutzung', 'plant_id']);

const text = (v: unknown): string => {
  if (v == null) return '';
  if (typeof v === 'string') return v.trim();
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  return JSON.stringify(v); // nested values kept as text rather than lost
};

/** Free data cleaned up: string keys and values, length-capped; undefined when empty. */
export function cleanDaten(raw: unknown): Record<string, string> | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const out: Record<string, string> = {};
  let n = 0;
  for (const [k, v] of Object.entries(raw)) {
    const key = k.trim().slice(0, MAX_DATEN_KEY), val = text(v).slice(0, MAX_DATEN_VALUE);
    if (!key || !val || key in out) continue;
    out[key] = val;
    if (++n >= MAX_DATEN) break;
  }
  return n ? out : undefined;
}

/** art/kennung/quelle/nutzung/daten of a stored area, validated (normalisation of plans). */
export function areaAttrs(raw: Record<string, unknown>): Partial<Pick<GardenPlanArea, 'art' | 'kennung' | 'quelle' | 'nutzung' | 'daten'>> {
  const out: Partial<Pick<GardenPlanArea, 'art' | 'kennung' | 'quelle' | 'nutzung' | 'daten'>> = {};
  const s = (v: unknown, max: number) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : '');
  if (s(raw.art, 40)) out.art = s(raw.art, 40);
  if (s(raw.kennung, 80)) out.kennung = s(raw.kennung, 80);
  if (s(raw.quelle, 300)) out.quelle = s(raw.quelle, 300);
  if (typeof raw.nutzung === 'string' && LAND_USES.has(raw.nutzung)) out.nutzung = raw.nutzung as GardenPlanArea['nutzung'];
  const d = cleanDaten(raw.daten);
  if (d) out.daten = d;
  return out;
}

/** The same from foreign GeoJSON/shapefile properties (names matched case-insensitively): kennung also from
 *  `flstkennz`, every other non-empty property except `skip` and the reserved ones into `daten`. */
export function areaAttrsFromProps(props: Record<string, unknown>, skip: string[] = []): ReturnType<typeof areaAttrs> {
  const lower = new Map(Object.keys(props).map(k => [k.toLowerCase(), k]));
  const get = (...names: string[]) => { for (const n of names) { const k = lower.get(n); if (k && text(props[k])) return text(props[k]); } return ''; };
  const nested = cleanDaten(props[lower.get('daten') ?? '']) ?? {};
  const skipped = new Set([...RESERVED_PROPS, 'daten', ...skip.map(k => k.toLowerCase())]);
  const rest = Object.fromEntries(Object.entries(props).filter(([k]) => !skipped.has(k.toLowerCase())));
  return areaAttrs({ art: get('art'), kennung: get('kennung', 'flstkennz'), quelle: get('quelle'), nutzung: get('nutzung').toLowerCase(), daten: { ...nested, ...rest } });
}

/** GeoJSON properties of an area's attributes: data keys flat (QGIS shows them as columns), a key that
 *  clashes with a reserved name gets the prefix `daten_`. */
export function areaProps(a: GardenPlanArea): Record<string, string> {
  const out: Record<string, string> = {};
  for (const k of ['art', 'kennung', 'quelle', 'nutzung'] as const) if (a[k]) out[k] = a[k]!;
  for (const [k, v] of Object.entries(a.daten ?? {})) out[RESERVED_PROPS.has(k.toLowerCase()) || k.toLowerCase() === 'daten' ? `daten_${k}` : k] = v;
  return out;
}
