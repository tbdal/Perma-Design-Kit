import { describe, expect, it } from 'vitest';
import { blankPixels } from '../src/lib/blank-tile';

const px = (...cells: number[][]) => new Uint8ClampedArray(cells.flat());

describe('blank aerial tiles (#957)', () => {
  it('finds one white or see-through colour', () => {
    expect(blankPixels(px([255, 255, 255, 255], [254, 255, 253, 255]))).toBe(true);
    expect(blankPixels(px([0, 0, 0, 0], [10, 3, 0, 1]))).toBe(true);
  });
  it('leaves pictures and other single colours alone', () => {
    expect(blankPixels(px([255, 255, 255, 255], [90, 140, 70, 255]))).toBe(false);
    expect(blankPixels(px([40, 120, 40, 255], [40, 120, 40, 255]))).toBe(false); // a uniform field is no blank answer
    expect(blankPixels(px([0, 0, 0, 255], [0, 0, 0, 255]))).toBe(false);
    expect(blankPixels(px())).toBe(false);
  });
});
