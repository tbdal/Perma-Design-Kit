import { afterEach, describe, expect, it, vi } from 'vitest';
import { blankPixels, refreshBlankTile } from '../src/lib/blank-tile';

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

describe('fetching a blank tile again', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('gives everyone who asks the same new picture, with one request (#1110)', async () => {
    const store = new Map<string, string>();
    const fetch = vi.fn(async () => new Response(new Blob(['x']), { headers: { 'content-type': 'image/png' } }));
    vi.stubGlobal('location', new URL('https://pdk.test/gartenplan/'));
    vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) });
    vi.stubGlobal('fetch', fetch);
    vi.stubGlobal('createImageBitmap', async () => ({ close() {} }));
    const url = '/geo/ortho/bw/x?BBOX=1';
    const [a, b] = await Promise.all([refreshBlankTile(url), refreshBlankTile(url)]);   // 2D and 3D at the same time
    expect(a).toMatch(/^blob:/);
    expect(b).toBe(a);
    expect(await refreshBlankTile(url)).toBe(a);                                       // a view built again later
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(await refreshBlankTile('https://tiles.example/geo/ortho/x')).toBeNull();
  });
});
