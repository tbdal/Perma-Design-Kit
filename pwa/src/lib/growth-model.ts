import type { PlantData } from './types';
import { deriveLayer, type PlantLayer } from './plant-layer';

/**
 * Growth-over-time heuristic for the Gartenplan visualization. PFAF has no
 * age-based growth data — only mature heightM/widthM and three independent
 * growSpeed flags. This is an INVENTED heuristic (simplified logistic
 * curve), not sourced data — treat any number derived from it as
 * illustrative, not horticultural fact.
 */
export type GrowthPace = 'low' | 'mid' | 'high';

const MATURITY_AGE_YEARS: Record<GrowthPace, number> = { high: 6, mid: 15, low: 30 };
/** Years to (nearly) full size by growth form (#6): a perennial herb is full-grown after a few seasons, a shrub well
 *  before a tree. Trees keep the original table. Same caveat: rough figures from garden practice, not measured data. */
const MATURITY_BY_LAYER: Record<PlantLayer, Record<GrowthPace, number>> = {
  tree: MATURITY_AGE_YEARS,
  shrub: { high: 3, mid: 7, low: 15 },
  climber: { high: 2, mid: 5, low: 10 },
  herb: { high: 1, mid: 2, low: 4 },
  rhizo: { high: 1, mid: 2, low: 3 },
};
/** Growth by growth form is a beta feature ('wuchsform'): off = every plant follows the tree table as before. */
let byForm = true;
export function setGrowthByForm(on: boolean): void { byForm = on; }
type LayerHint = Partial<Pick<PlantData, 'heightM' | 'groundCover' | 'habit'>>;
/** The layer when the plant says enough about its form (habit or height); else null = the tree table as before. */
export function growthLayer(p: LayerHint): PlantLayer | null {
  if (!byForm) return null;
  return p.habit || p.heightM != null ? deriveLayer({ heightM: p.heightM ?? null, groundCover: !!p.groundCover, habit: p.habit }) : null;
}
const MIN_DISPLAY_RADIUS_M = 0.08; // ~8cm floor so a year-0 planting stays visible/clickable

/** 0 or ≥2 flags set is ambiguous — falls back to 'mid'. */
export function resolveGrowthPace(
  p: Pick<PlantData, 'growSpeedLow' | 'growSpeedMid' | 'growSpeedHigh'>
): GrowthPace {
  const set = [p.growSpeedHigh, p.growSpeedMid, p.growSpeedLow].filter(Boolean).length;
  if (set === 1) return p.growSpeedHigh ? 'high' : p.growSpeedLow ? 'low' : 'mid';
  return 'mid';
}

/** size(t)/final = 1 / (1 + e^-k(t - tMid)); tMid = maturityAge/2;
 *  k = ln(19)/tMid so the curve hits ~95% of final size at maturityAge. */
export function growthFraction(years: number, pace: GrowthPace, layer: PlantLayer | null = null): number {
  const tMid = maturityYears(pace, layer) / 2;
  const k = Math.log(19) / tMid;
  return 1 / (1 + Math.exp(-k * (Math.max(0, years) - tMid)));
}

/** Years until a plant of this pace is (nearly) full size. */
export function maturityYears(pace: GrowthPace, layer: PlantLayer | null = null): number {
  return (layer ? MATURITY_BY_LAYER[layer] : MATURITY_AGE_YEARS)[pace];
}

/**
 * Trunk radius for the 3D view, from the current height (stem/height ratio of
 * roughly 1:45 in diameter for a mature tree) — and, unlike the crown, the
 * trunk keeps thickening after the plant is full size: up to +80 % over the
 * following 40 years. Same caveat as above: an illustrative heuristic.
 */
export function trunkRadiusM(currentHeightM: number, years: number, pace: GrowthPace): number {
  const extra = Math.min(1, Math.max(0, (years - MATURITY_AGE_YEARS[pace]) / 40));
  return Math.max(0.012, (currentHeightM / 90) * (1 + 0.8 * extra));
}

export function displayRadiusM(
  p: Pick<PlantData, 'widthM' | 'growSpeedLow' | 'growSpeedMid' | 'growSpeedHigh'> & LayerHint,
  years: number
): number {
  const finalWidthM = p.widthM && p.widthM > 0 ? p.widthM : 0.5; // unknown widthM ⇒ small default
  const finalRadius = finalWidthM / 2;
  return Math.max(MIN_DISPLAY_RADIUS_M, finalRadius * growthFraction(years, resolveGrowthPace(p), growthLayer(p)));
}
