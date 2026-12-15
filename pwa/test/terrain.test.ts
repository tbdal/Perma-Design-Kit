import { describe, it, expect } from 'vitest';
import { terrariumElevation, sampleGrid, slopeInfo, contourSegments, joinSegments, contourInterval, type ElevationGrid, gridRange, gridLayout, cropGrid, terrainTileRange } from '../src/lib/terrain';

/** 21 × 21 grid, 1 m cells, a plane rising 0.1 m per metre towards +x (east). */
function plane(ax: number, by: number, base = 500): ElevationGrid {
  const nx = 21, ny = 21, heights = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) heights[j * nx + i] = base + ax * i + by * j;
  return { minX: 0, minY: 0, cellM: 1, nx, ny, heights, sources: ['test'] };
}

describe('terrain', () => {
  it('decodes terrarium pixels', () => {
    expect(terrariumElevation(128, 0, 0)).toBe(0);
    expect(terrariumElevation(129, 244, 128)).toBeCloseTo(500.5, 6);
  });

  it('samples bilinearly and clamps at the edge', () => {
    const g = plane(0.1, 0);
    expect(sampleGrid(g, 5.5, 3)).toBeCloseTo(500.55, 5);
    expect(sampleGrid(g, -10, 3)).toBeCloseTo(500, 5);
  });

  it('fits slope and aspect (rising east → faces west)', () => {
    const s = slopeInfo(plane(0.1, 0), () => true)!;
    expect(s.slopeDeg).toBeCloseTo(Math.atan(0.1) * 180 / Math.PI, 3);
    expect(s.aspectDeg).toBeCloseTo(270, 3);
    expect(s.minM).toBe(500);
    expect(s.maxM).toBeCloseTo(502, 5);
  });

  it('a plan rising towards +y (south) faces north; rotation turns the bearing', () => {
    expect(slopeInfo(plane(0, 0.2), () => true)!.aspectDeg).toBeCloseTo(0, 3);
    expect(slopeInfo(plane(0, 0.2), () => true, 90)!.aspectDeg).toBeCloseTo(90, 3);
  });

  it('reports flat ground without aspect', () => {
    expect(slopeInfo(plane(0, 0), () => true)!.aspectDeg).toBeNull();
  });

  it('draws contour segments at the requested interval', () => {
    const segs = contourSegments(plane(0.1, 0), 0.5);
    const levels = [...new Set(segs.map(s => s.level))];
    expect(levels).toEqual(expect.arrayContaining([500.5, 501, 501.5]));
    expect(levels).not.toContain(500); // exactly the minimum: no crossing
    // the 501 m line runs north–south at x = 10
    for (const s of segs.filter(s => s.level === 501)) { expect(s.seg[0]).toBeCloseTo(10, 5); expect(s.seg[2]).toBeCloseTo(10, 5); }
  });

  it('joins the cell segments of a level into one line', () => {
    const segs = contourSegments(plane(0.1, 0), 0.5).filter(s => s.level === 501).map(s => s.seg);
    const lines = joinSegments(segs);
    expect(lines).toHaveLength(1);
    expect(lines[0]).toHaveLength(segs.length + 1);
    expect(joinSegments([[0, 0, 1, 0], [2, 0, 1, 0], [5, 5, 6, 6]]).map(l => l.length).sort()).toEqual([2, 3]);
  });

  it('picks a readable contour interval', () => {
    expect(contourInterval(2)).toBe(0.25);
    expect(contourInterval(30)).toBe(5);
  });
});

describe('gridRange', () => {
  it('handles grids far bigger than the argument limit', () => {
    const heights = new Float32Array(2_000_000).fill(50);
    heights[123_456] = -3; heights[1_999_999] = 812;
    expect(gridRange({ heights })).toEqual({ min: -3, max: 812 });
  });
});

describe('gridLayout', () => {
  it('uses one step on both axes of a non-square plan, covering the whole rect', () => {
    const rect = { minX: -10, minY: -10, maxX: 110, maxY: 27 };   // 120 × 37 m
    const g = gridLayout(rect, 4);
    expect(g).toEqual({ nx: 31, ny: 11, maxX: 110, maxY: 30 });   // y overshoots by 3 m instead of stretching the cells
    expect((g.maxX - rect.minX) / (g.nx - 1)).toBe((g.maxY - rect.minY) / (g.ny - 1));
  });

  it('uses finer tiles for small plans and coarser ones for big plans instead of failing', () => {
    const geo = { lat: 52.1, lon: 11.6, rotationDeg: 0, basemap: 'none' as const, opacity: 1 };
    const small = terrainTileRange(geo, { minX: -300, minY: -300, maxX: 600, maxY: 600 });
    const big = terrainTileRange(geo, { minX: -2000, minY: -2000, maxX: 4000, maxY: 4000 });
    expect(small.z).toBe(15);
    expect(big.z).toBeLessThan(15);
    for (const r of [small, big]) expect((r.tx1 - r.tx0 + 1) * (r.ty1 - r.ty0 + 1)).toBeLessThanOrEqual(16);
  });
});

describe('cropGrid (#1010)', () => {
  // 101 × 101 cells of 10 m from (-500, -500): a slope of 1 m per 10 m eastwards, 100 m across the whole grid
  const nx = 101, heights = new Float32Array(nx * nx).map((_, k) => (k % nx));
  const g: ElevationGrid = { minX: -500, minY: -500, cellM: 10, nx, ny: nx, heights, sources: [] };
  it('keeps only the cells around a box, with their positions', () => {
    const c = cropGrid(g, -25, -25, 25, 25);
    expect([c.minX, c.minY, c.nx, c.ny]).toEqual([-30, -30, 7, 7]);
    expect(c.heights[0]).toBe(47); // column of x = -30
    expect(gridRange(c)).toEqual({ min: 47, max: 53 });
  });
  it('lets a fine spacing fit near the plan that the whole terrain would refuse', () => {
    expect(Math.max(0.5, (gridRange(g).max - gridRange(g).min) / 150)).toBeGreaterThan(0.5);
    const near = cropGrid(g, -25, -25, 25, 25), r = gridRange(near);
    expect(Math.max(0.5, (r.max - r.min) / 150)).toBe(0.5);
    expect(new Set(contourSegments(near, 0.5).map(s => s.level)).has(50.5)).toBe(true);
  });
});
