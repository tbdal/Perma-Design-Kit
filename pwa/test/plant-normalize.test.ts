import { describe, expect, it } from 'vitest';
import { normalizePlant, normalizePlants, normalizeGardenPlan } from '../src/lib/plant-normalize';

describe('normalizePlant', () => {
  it('keeps an empty add date empty (a restore must not make the plant "just added")', () => {
    expect(normalizePlant({ id: 'a', latinName: 'X', createdAt: '' })!.createdAt).toBe('');
    expect(Date.parse(normalizePlant({ id: 'a', latinName: 'X' })!.createdAt)).not.toBeNaN();
    expect(normalizePlant({ id: 'a', latinName: 'X', createdAt: '2024-01-02T00:00:00.000Z' })!.createdAt).toBe('2024-01-02T00:00:00.000Z');
  });
  it('fills fields missing from old export files', () => {
    const p = normalizePlant({ id: 'a', latinName: 'Malus domestica', commonName: 'Apfel' })!;
    expect(p.id).toBe('a');
    expect(p.groups).toEqual([]);
    expect(p.fruitMonths).toHaveLength(12);
    expect(p.wood).toBe(false);
    expect(p.printCount).toBe(1);
  });

  it('gives records without an id a new one', () => {
    const p = normalizePlant({ latinName: 'Acer saccharum', commonName: 'Zucker-Ahorn' })!;
    expect(p.id).toMatch(/^[0-9a-f-]{36}$/);
  });

  it('drops values of the wrong type instead of keeping them', () => {
    const p = normalizePlant({
      latinName: 'X', heightM: '<img src=x onerror=alert(1)>', widthM: -3,
      eatable: 'yes', eatableScore: 99, fruitMonths: 'all', groups: ['A', 42, ' A ', 'B'],
    })!;
    expect(p.heightM).toBeNull();
    expect(p.widthM).toBeNull();
    expect(p.eatable).toBe(false);
    expect(p.eatableScore).toBe(5);
    expect(p.fruitMonths.every(m => m === false)).toBe(true);
    expect(p.groups).toEqual(['A', 'B']);
  });

  it('accepts numeric strings for dimensions', () => {
    expect(normalizePlant({ latinName: 'X', heightM: '2,5' })!.heightM).toBe(2.5);
  });

  it('only keeps http(s) image URLs', () => {
    expect(normalizePlant({ latinName: 'X', imageUrl: 'javascript:alert(1)' })!.imageUrl).toBe('');
    expect(normalizePlant({ latinName: 'X', imageUrl: 'https://upload.wikimedia.org/a.jpg' })!.imageUrl).toBe('https://upload.wikimedia.org/a.jpg');
  });

  it('keeps only known field sources', () => {
    const p = normalizePlant({ latinName: 'X', _sources: { eatable: 'pfaf', latinName: 'evil', bogusField: 'manual' } })!;
    expect(p._sources).toEqual({ eatable: 'pfaf' });
  });

  it('rejects non-objects and records without any name', () => {
    expect(normalizePlant(null)).toBeNull();
    expect(normalizePlant('plant')).toBeNull();
    expect(normalizePlant({ id: 'x' })).toBeNull();
    expect(normalizePlants([{ latinName: 'A' }, 7, { commonName: 'B' }])).toHaveLength(2);
  });
});

describe('normalizeGardenPlan', () => {
  it('keeps kind, official id, source, use and free data of areas, cleaned (#762)', () => {
    const pts = [{ xM: 0, yM: 0 }, { xM: 1, yM: 0 }, { xM: 1, yM: 1 }];
    const g = normalizeGardenPlan({ id: 'g', areas: [{ id: 'a', name: 'A', color: '#22c55e', points: pts, art: 'Flurstück', kennung: 'K1', quelle: 'ALKIS', nutzung: 'gruenland', daten: { Blatt: 410, leer: '', ' ': 'x', obj: { a: 1 } } },
      { id: 'b', name: 'B', color: '#22c55e', points: pts, nutzung: 'wiese', daten: [] }] })!;
    expect(g.areas[0]).toMatchObject({ art: 'Flurstück', kennung: 'K1', quelle: 'ALKIS', nutzung: 'gruenland', daten: { Blatt: '410', obj: '{"a":1}' } });
    expect(g.areas[1]).not.toHaveProperty('nutzung');
    expect(g.areas[1]).not.toHaveProperty('daten');
  });

  it('drops malformed placements and boundary points', () => {
    const g = normalizeGardenPlan({
      id: 'g', boundary: [{ xM: 0, yM: 0 }, { xM: 'a' }],
      placements: [{ plantId: 'p', xM: 1, yM: 2 }, { xM: 1, yM: 2 }],
    })!;
    expect(g.boundary).toEqual([{ xM: 0, yM: 0 }]);
    expect(g.placements).toHaveLength(1);
    expect(g.placements[0].plantId).toBe('p');
  });

  it('keeps a valid geo anchor and drops a broken one', () => {
    const g = normalizeGardenPlan({ id: 'g', geo: { lat: 50, lon: 8, rotationDeg: -30, basemap: 'x', opacity: 3 } })!;
    expect(g.geo).toEqual({ lat: 50, lon: 8, rotationDeg: 330, basemap: 'osm', opacity: 1 });
    expect(normalizeGardenPlan({ id: 'g', geo: { lat: 'a', lon: 8 } })!.geo).toBeNull();
    expect(normalizeGardenPlan({ id: 'g', geo: { lat: 89, lon: 8 } })!.geo).toBeNull();
    expect(normalizeGardenPlan({ id: 'g' })!.geo).toBeNull();
  });

  it('keeps valid areas, fixes bad colors and drops degenerate polygons', () => {
    const pts = [{ xM: 0, yM: 0 }, { xM: 2, yM: 0 }, { xM: 2, yM: 2 }];
    const g = normalizeGardenPlan({ id: 'g', areas: [
      { id: 'a', name: 'Beet', color: '#AABBCC', points: pts },
      { name: 'x', color: 'red', points: pts },
      { name: 'zu klein', points: pts.slice(0, 2) },
      'kaputt',
    ] })!;
    expect(g.areas).toHaveLength(2);
    expect(g.areas[0]).toEqual({ id: 'a', name: 'Beet', color: '#aabbcc', points: pts });
    expect(g.areas[1].color).toBe('#22c55e');
    expect(normalizeGardenPlan({ id: 'g' })!.areas).toEqual([]);
  });

  it('keeps module data (ext) as plain JSON, drops it when empty, not an object or too large', () => {
    const ext = { mod: { list: [{ id: 'x', on: true }] } };
    expect(normalizeGardenPlan({ id: 'g', ext })!.ext).toEqual(ext);
    expect('ext' in normalizeGardenPlan({ id: 'g', ext: {} })!).toBe(false);
    expect('ext' in normalizeGardenPlan({ id: 'g', ext: [1] })!).toBe(false);
    expect('ext' in normalizeGardenPlan({ id: 'g', ext: { big: 'x'.repeat(300 * 1024) } })!).toBe(false);
  });

  it('lets the dossier carry its files (up to 8 MB) without raising the limit for other module data', () => {
    const dossier = { items: [{ id: 'f', kind: 'file', data: 'x'.repeat(2_000_000) }] };
    expect(normalizeGardenPlan({ id: 'g', ext: { notizen: { a: 1 }, dossier } })!.ext).toEqual({ notizen: { a: 1 }, dossier });
    expect(normalizeGardenPlan({ id: 'g', ext: { dossier: { items: [{ data: 'x'.repeat(9_000_000) }] }, notizen: { a: 1 } } })!.ext).toEqual({ notizen: { a: 1 } });
    expect('ext' in normalizeGardenPlan({ id: 'g', ext: { other: 'y'.repeat(300_000) } })!).toBe(false);
  });
});
