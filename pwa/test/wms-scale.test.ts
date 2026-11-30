import { describe, expect, it } from 'vitest';
import { tileUrl, wmsTilePx } from '../src/lib/gartenplan-background';

describe('WMS tiles inside the layer\'s scale range', () => {
  const tileM = (z: number) => 40075016.686 / 2 ** z;
  it('asks for more pixels when the service draws the layer only zoomed in', () => {
    expect(wmsTilePx(tileM(17), { max: 5000 })).toBe(256); // 1 : 4265
    expect(wmsTilePx(tileM(15), { max: 5000 })).toBe(1024);
    expect(wmsTilePx(tileM(18), { max: 2000, min: 10 })).toBe(512);
    expect(wmsTilePx(tileM(10), { max: 5000 })).toBe(256); // out of reach: as before
    expect(wmsTilePx(tileM(21), { min: 1000 })).toBe(64);
    expect(wmsTilePx(tileM(18), { min: 100000 })).toBe(4); // a coarse map drawn only zoomed out, asked with few pixels
    expect(wmsTilePx(tileM(20), { min: 100000 })).toBe(1);
  });
  it('rewrites WIDTH/HEIGHT, also inside an encoded proxy address', () => {
    const src = { url: 'https://a/wms?LAYERS=x&WIDTH=256&HEIGHT=256&BBOX={bbox}', maxZoom: 20, attributionHtml: '', wmsScale: { max: 5000 } };
    expect(tileUrl(src, 15, 0, 0)).toContain('WIDTH=1024&HEIGHT=1024');
    const prox = { ...src, url: `/api/x/k?bbox={bbox}&u=${encodeURIComponent('https://a/wms?WIDTH=256&HEIGHT=256&BBOX={bbox}')}` };
    expect(tileUrl(prox, 15, 0, 0)).toContain('WIDTH%3D1024%26HEIGHT%3D1024');
    expect(tileUrl({ ...src, wmsScale: undefined }, 15, 0, 0)).toContain('WIDTH=256&HEIGHT=256');
    const arc = { url: 'https://b/MapServer/export?bbox={bbox}&size=256,256&f=image', maxZoom: 20, attributionHtml: '', wmsScale: { min: 100000 } };
    expect(tileUrl(arc, 17, 0, 0)).toContain('size=8,8');
  });
});
