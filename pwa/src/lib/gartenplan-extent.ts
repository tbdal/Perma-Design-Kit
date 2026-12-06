import type { GardenPlan } from './types';
import { planToLatLon } from './gartenplan-geo';

/** Largest plan side in meters (drawing, import, growing). */
export const MAX_PLAN_M = 5000;

// Lets the plan grow when something is dragged past its edge (boundary or
// area corner, plant): the rectangle is extended in whole grid cells plus a
// margin, every coordinate is shifted so 0,0 stays the top-left corner, and
// the map anchor moves along — the map background therefore stays put.

/** Grows `plan` in place so every boundary/area vertex and placement lies
 *  inside it. Returns the shift applied to all coordinates (in meters), or
 *  null if everything already fit. */
export function growPlanToFit(plan: GardenPlan, marginM = 1): { dx: number; dy: number } | null {
  const pts = [
    ...plan.boundary,
    ...(plan.areas ?? []).flatMap(a => a.points),
    ...plan.placements.map(p => ({ xM: p.xM, yM: p.yM })),
  ];
  if (pts.length === 0) return null;
  const minX = Math.min(...pts.map(p => p.xM)), maxX = Math.max(...pts.map(p => p.xM));
  const minY = Math.min(...pts.map(p => p.yM)), maxY = Math.max(...pts.map(p => p.yM));
  const w = plan.areaWidthM, h = plan.areaHeightM;
  if (minX >= 0 && minY >= 0 && maxX <= w && maxY <= h) return null;

  const s = plan.gridSpacingM || 1;
  // Never beyond MAX_PLAN_M a side (a restore cuts bigger plans down, points then lay outside): what was dragged
  // further is held at the edge.
  const newMinX = minX < 0 ? Math.max(Math.floor((minX - marginM) / s) * s, Math.min(0, w - MAX_PLAN_M)) : 0;
  const newMinY = minY < 0 ? Math.max(Math.floor((minY - marginM) / s) * s, Math.min(0, h - MAX_PLAN_M)) : 0;
  const newMaxX = maxX > w ? Math.min(Math.ceil((maxX + marginM) / s) * s, Math.max(w, newMinX + MAX_PLAN_M)) : w;
  const newMaxY = maxY > h ? Math.min(Math.ceil((maxY + marginM) / s) * s, Math.max(h, newMinY + MAX_PLAN_M)) : h;
  const dx = newMinX ? -newMinX : 0, dy = newMinY ? -newMinY : 0; // no -0

  if (plan.geo && (dx || dy)) {
    const o = planToLatLon({ xM: newMinX, yM: newMinY }, plan.geo);
    plan.geo = { ...plan.geo, lat: o.lat, lon: o.lon };
  }
  const shift = (p: { xM: number; yM: number }) => {
    p.xM = Math.min(newMaxX, Math.max(newMinX, p.xM)) + dx;
    p.yM = Math.min(newMaxY, Math.max(newMinY, p.yM)) + dy;
  };
  plan.boundary.forEach(shift);
  (plan.areas ?? []).forEach(a => a.points.forEach(shift));
  plan.placements.forEach(shift);
  if (plan.zones) { plan.zones.centerXM += dx; plan.zones.centerYM += dy; }
  if (dx || dy) plan.originShiftM = { xM: (plan.originShiftM?.xM ?? 0) + dx, yM: (plan.originShiftM?.yM ?? 0) + dy };
  plan.areaWidthM = newMaxX - newMinX;
  plan.areaHeightM = newMaxY - newMinY;
  return dx || dy || plan.areaWidthM !== w || plan.areaHeightM !== h ? { dx, dy } : null; // only held at the edge: not grown
}
