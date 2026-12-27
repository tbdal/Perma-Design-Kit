import { describe, expect, it } from 'vitest';
import { areaNamesSvg, areasSvg } from '../src/lib/gartenplan-render';

const sq = (x: number) => [{ xM: x, yM: 0 }, { xM: x + 4, yM: 0 }, { xM: x + 4, yM: 4 }, { xM: x, yM: 4 }];

describe('area names on the plan', () => {
  it('are a layer of their own, so no fill or plant covers them', () => {
    const areas = [{ id: 'a', name: 'Eins', color: '#22c55e', points: sq(0) }, { id: 'b', name: 'Zwei', color: '#3b82f6', points: sq(2) }, { id: 'c', name: '', color: '#000000', points: sq(6) }];
    expect(areasSvg(areas, null)).not.toContain('<text');
    expect(areaNamesSvg(areas).match(/data-area-name="(\w)"/g)).toEqual(['data-area-name="a"', 'data-area-name="b"']);
    expect(areaNamesSvg(areas.slice(2))).toBe('');
  });
});
