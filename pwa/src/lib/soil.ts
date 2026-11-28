// Soil per area (Werkstatt #600, stage 1): each area of a plan — and the plot itself for everything outside an area —
// can carry a short soil profile. Plants are checked against the soil of the smallest area they stand in, with the data
// the plants already have (pH in five steps, water dry/mid/wet) and, since stage 2, the texture from PFAF (light/medium/
// heavy) and "prefers well-drained soil". The texture can be set finer as a USDA class (soil-triangle.ts).
import type { GardenPlan, GardenPlanPoint, PlantData } from './types';
import { pointInPolygon, polygonAreaM2 } from './gartenplan-geometry';
import { textureClass } from './soil-triangle';

export type SoilTexture = 'L' | 'M' | 'H';
export type SoilWater = 'd' | 'm' | 'w' | 's';
export type SoilNutrients = 'poor' | 'mid' | 'rich';
/** Every field may stay empty: then it is not checked. ph: 0 very acidic … 4 very alkaline (the plant data's steps). */
export interface Soil { tex?: SoilTexture; ph?: number; wat?: SoilWater; nut?: SoilNutrients; /** USDA texture class (soil-triangle.ts); sets `tex`. */ cls?: string;
  /** Soil type (Braunerde, Pseudogley …), a note that presets empty fields (#616). */ typ?: string;
  /** Where the values came from: a soil map ('buek', 'soilgrids'); absent = own observation (#616). */ src?: string;
  /** Own soil analysis (lab or test kit, #644): measured values; a measured pH sets `ph`. */ lab?: SoilLab }

/** ph: measured value; humus in %; p/k/mg in mg per 100 g soil (P₂O₅, K₂O, Mg as German labs report them). */
export interface SoilLab { date?: string; ph?: number; humus?: number; p?: number; k?: number; mg?: number; note?: string }
const LAB_RANGE = { ph: [2, 11], humus: [0, 100], p: [0, 500], k: [0, 500], mg: [0, 500] } as const;

export function normalizeSoilLab(raw: unknown): SoilLab | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>, l: SoilLab = {};
  for (const [k, [lo, hi]] of Object.entries(LAB_RANGE) as [keyof typeof LAB_RANGE, readonly [number, number]][]) {
    const v = r[k];
    if (typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi) l[k] = Math.round(v * 100) / 100;
  }
  if (typeof r.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.date)) l.date = r.date;
  if (typeof r.note === 'string' && r.note.trim()) l.note = r.note.trim().slice(0, 500);
  return Object.keys(l).length ? l : null;
}

export const SOIL_TEX: SoilTexture[] = ['L', 'M', 'H'];
export const SOIL_WAT: SoilWater[] = ['d', 'm', 'w', 's'];
export const SOIL_NUT: SoilNutrients[] = ['poor', 'mid', 'rich'];
const PH_KEYS = ['phVeryAcid', 'phAcid', 'phNeutral', 'phAlkaline', 'phVeryAlkaline'] as const;

/** Stored value → a valid soil, or null when nothing is set. */
export function normalizeSoil(raw: unknown): Soil | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>, s: Soil = {};
  if (SOIL_TEX.includes(r.tex as SoilTexture)) s.tex = r.tex as SoilTexture;
  if (Number.isInteger(r.ph) && (r.ph as number) >= 0 && (r.ph as number) <= 4) s.ph = r.ph as number;
  if (SOIL_WAT.includes(r.wat as SoilWater)) s.wat = r.wat as SoilWater;
  if (SOIL_NUT.includes(r.nut as SoilNutrients)) s.nut = r.nut as SoilNutrients;
  const c = typeof r.cls === 'string' ? textureClass(r.cls) : undefined;
  if (c) { s.cls = c.k; s.tex = c.z; } // the class decides the step
  if (typeof r.typ === 'string' && r.typ.trim()) s.typ = r.typ.trim().slice(0, 60);
  if (r.src === 'buek' || r.src === 'soilgrids') s.src = r.src;
  const lab = normalizeSoilLab(r.lab);
  if (lab) s.lab = lab;
  return Object.keys(s).some(k => k !== 'src') ? s : null; // a source alone is no soil
}

/** The soil at a plan point: the smallest area there that has a soil, else the plot's; with where it comes from. */
export function soilAt(plan: Pick<GardenPlan, 'areas' | 'soil'>, at: GardenPlanPoint): { soil: Soil; areaId: string | null } | null {
  const hit = plan.areas.filter(a => a.soil && a.points.length >= 3 && pointInPolygon(at, a.points))
    .sort((a, b) => polygonAreaM2(a.points) - polygonAreaM2(b.points))[0];
  if (hit) return { soil: hit.soil!, areaId: hit.id };
  return plan.soil ? { soil: plan.soil, areaId: null } : null;
}

export type SoilIssue = { kind: 'ph'; need: [number, number]; have: number } | { kind: 'tex'; have: SoilTexture } | { kind: 'dry' | 'wet' | 'waterlogged' };
const TEX_KEYS = { L: 'soilLight', M: 'soilMedium', H: 'soilHeavy' } as const;
export interface SoilCheck { level: 'ok' | 'hint' | 'unsuitable'; issues: SoilIssue[] }

/** How a plant fits a soil; null when the plant has none of the data to compare (no hint then).
 *  pH outside the plant's steps, a dry or wet soil the plant does not take: hint. Waterlogged soil for a plant that
 *  does not take wet ground: unsuitable (the commonest cause of losses in the first year). */
export function soilCheck(p: Pick<PlantData, 'waterDry' | 'waterMid' | 'waterWet' | (typeof PH_KEYS)[number]> & Partial<Pick<PlantData, 'soilLight' | 'soilMedium' | 'soilHeavy' | 'soilWellDrained'>>, s: Soil): SoilCheck | null {
  const issues: SoilIssue[] = [];
  let known = false, level: SoilCheck['level'] = 'ok';
  const steps = PH_KEYS.map((k, i) => (p[k] ? i : -1)).filter(i => i >= 0);
  if (s.ph != null && steps.length) {
    known = true;
    if (!steps.includes(s.ph)) { issues.push({ kind: 'ph', need: [steps[0], steps[steps.length - 1]], have: s.ph }); level = 'hint'; }
  }
  if (s.tex && (p.soilLight || p.soilMedium || p.soilHeavy)) {
    known = true;
    if (!p[TEX_KEYS[s.tex]]) { issues.push({ kind: 'tex', have: s.tex }); level = 'hint'; }
  }
  if (s.wat === 's' && p.soilWellDrained) { known = true; issues.push({ kind: 'waterlogged' }); level = 'unsuitable'; }
  else if (s.wat && (p.waterDry || p.waterMid || p.waterWet)) {
    known = true;
    if (s.wat === 's' && !p.waterWet) { issues.push({ kind: 'waterlogged' }); level = 'unsuitable'; }
    else if (s.wat === 'w' && !p.waterWet) { issues.push({ kind: 'wet' }); if (level === 'ok') level = 'hint'; }
    else if (s.wat === 'd' && !p.waterDry) { issues.push({ kind: 'dry' }); if (level === 'ok') level = 'hint'; }
  }
  return known ? { level, issues } : null;
}
