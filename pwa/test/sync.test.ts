import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createEmptyPlant, createEmptyGardenPlan, createEmptyPolyculture, type PlantData, type Polyculture, type GardenPlan } from '../src/lib/types';
import type { VarietyList } from '../src/lib/varieties';
import type { PlanView } from '../src/lib/plan-view';

// In-memory stand-ins for IndexedDB and localStorage.
const db = { plants: [] as PlantData[], polycultures: [] as Polyculture[], gardenPlans: [] as GardenPlan[], varietyLists: [] as VarietyList[] };
const put = <T extends { id: string }>(store: T[], items: T[]) => {
  for (const item of items) {
    const i = store.findIndex(x => x.id === item.id);
    if (i >= 0) store[i] = item; else store.push(item);
  }
};
vi.mock('../src/lib/db', () => ({
  getAllPlants: async () => db.plants,
  getAllPolycultures: async () => db.polycultures,
  getAllGardenPlans: async () => db.gardenPlans,
  getVarietyLists: async () => db.varietyLists,
  importPlants: async (x: PlantData[]) => put(db.plants, x),
  importPolycultures: async (x: Polyculture[]) => put(db.polycultures, x),
  importGardenPlans: async (x: GardenPlan[]) => put(db.gardenPlans, x),
  saveVarietyList: async (x: VarietyList) => put(db.varietyLists, [x]),
  reopenDB: () => {},
  removeDeleted: async (st: 'plants' | 'polycultures' | 'gardenPlans', ids: string[]) => { (db as any)[st] = (db as any)[st].filter((r: { id: string }) => !ids.includes(r.id)); },
}));

const store: Record<string, string> = {};
(globalThis as any).localStorage = {
  getItem: (k: string) => store[k] ?? null,
  setItem: (k: string, v: string) => { store[k] = v; },
  removeItem: (k: string) => { delete store[k]; },
};

import {
  buildBackup, parseBackup, applyBackup, backupIsEmpty, autoSyncIfConfigured, getSyncProblem,
  webdavPush, rememberPulled, forgetSyncState, registerSyncTarget, AUTO_SYNC_RETRY_MS, syncProviderLabel, syncMarker, syncFingerprint, reportSyncConflict,
  type BuiltBackup,
} from '../src/lib/sync';
import { loadSettings, saveSettings } from '../src/lib/settings';
import { planViewKey, readPlanView } from '../src/lib/plan-view';

const plant = { ...createEmptyPlant(), id: 'p1', latinName: 'Malus domestica', commonName: 'Apfel', nitrogenFix: true };
const pc = { ...createEmptyPolyculture(), id: 'pc1', name: 'Apfelgilde', anchorPlantId: 'p1', members: [{ plantId: 'p1', role: 'other' as const, notes: 'x' }] };
const plan = {
  ...createEmptyGardenPlan(), id: 'gp1', name: 'Waldgarten',
  placements: [{ id: 'x', plantId: 'p1', xM: 1, yM: 2, notes: '' }],
  areas: [{ id: 'a1', name: 'Teich', color: '#3b82f6', points: [{ xM: 0, yM: 0 }, { xM: 2, yM: 0 }, { xM: 2, yM: 2 }] }],
  geo: { lat: 49.5, lon: 8.3, rotationDeg: 0, basemap: 'osm' as const, opacity: 0.6 },
  plantPrices: { p1: 24.5 }, startYear: 2025,
};
const csvList: VarietyList = {
  id: 'vl1', name: 'Meine Äpfel', source: 'csv', license: 'eigene Liste', importedAt: '2026-01-02T03:04:05.000Z', enabled: true,
  entries: [{ name: 'Boskoop', species: 'malus domestica', synonyms: ['Belle de Boskoop'] }],
};
const wikidataList: VarietyList = { ...csvList, id: 'wikidata-fruit', name: 'Wikidata', source: 'wikidata', entries: [{ name: 'Topaz', species: 'malus domestica', wikidataId: 'Q123' }] };
const view: PlanView = { view2d: { x: 0, y: 0, w: 100, h: 50 }, cam3d: null, mode: '2d', sun: null };

function fillDevice() {
  db.plants = [plant]; db.polycultures = [pc]; db.gardenPlans = [plan]; db.varietyLists = [csvList, wikidataList];
  store[planViewKey('gp1')] = JSON.stringify(view);
}
function emptyDevice() {
  db.plants = []; db.polycultures = []; db.gardenPlans = []; db.varietyLists = [];
  for (const k of Object.keys(store)) delete store[k];
}

beforeEach(fillDevice);
afterEach(() => { emptyDevice(); vi.unstubAllGlobals(); });

describe('backup round trip', () => {
  it('restores everything onto an empty device', async () => {
    saveSettings({ ...loadSettings(), defaultView: 'list', dotCodes: true });
    const { json } = await buildBackup();
    emptyDevice();

    const parsed = parseBackup(json);
    expect(backupIsEmpty(parsed)).toBe(false);
    await applyBackup(parsed);

    expect(db.plants).toEqual([plant]);
    expect(db.polycultures).toEqual([pc]);
    expect(db.gardenPlans).toEqual([plan]);
    expect(db.varietyLists).toEqual([csvList]);
    expect(readPlanView('gp1')).toEqual(view);
    expect(loadSettings().defaultView).toBe('list');
    expect(loadSettings().dotCodes).toBe(true);
  });

  it('leaves the Wikidata variety list out (it is re-imported with one click)', async () => {
    const parsed = parseBackup((await buildBackup()).json);
    expect(parsed.varietyLists.map(l => l.id)).toEqual(['vl1']);
  });

  it('merges: same id is replaced, other records stay', async () => {
    const { json } = await buildBackup();
    const local = { ...createEmptyPlant(), id: 'p2', latinName: 'Pyrus communis' };
    db.plants = [{ ...plant, commonName: 'geändert' }, local];
    await applyBackup(parseBackup(json));
    expect(db.plants.find(p => p.id === 'p1')?.commonName).toBe('Apfel');
    expect(db.plants.find(p => p.id === 'p2')).toEqual(local);
  });

  it('a pull keeps records edited here after the backup; a file restore overwrites them', async () => {
    const old = '2026-01-01T00:00:00.000Z', newer = '2026-02-01T00:00:00.000Z';
    db.plants = [{ ...plant, updatedAt: old }]; db.polycultures = [{ ...pc, updatedAt: old }]; db.gardenPlans = [{ ...plan, updatedAt: old }];
    const parsed = parseBackup((await buildBackup()).json);
    const edited = () => {
      db.plants = [{ ...plant, commonName: 'lokal', updatedAt: newer }];
      db.polycultures = [{ ...pc, name: 'lokal', updatedAt: newer }];
      db.gardenPlans = [{ ...plan, name: 'lokal', updatedAt: newer }];
    };
    edited();
    expect(await applyBackup(parsed, { keepNewer: true })).toEqual({ keptLocal: 3 });
    expect([db.plants[0].commonName, db.polycultures[0].name, db.gardenPlans[0].name]).toEqual(['lokal', 'lokal', 'lokal']);
    edited();
    expect(await applyBackup(parsed)).toEqual({ keptLocal: 0 });
    expect([db.plants[0].commonName, db.polycultures[0].name, db.gardenPlans[0].name]).toEqual(['Apfel', 'Apfelgilde', 'Waldgarten']);
  });

  it('deletions travel with a sync (Löschmarken); an edit after the deletion wins; a file restore brings it back', async () => {
    const t0 = '2026-01-01T00:00:00.000Z';
    const { noteDeleted, readDeletions } = await import('../src/lib/deletions');
    // device A: plant and plan deleted after their last change
    db.plants = [{ ...plant, updatedAt: t0 }]; db.polycultures = [{ ...pc, updatedAt: t0 }]; db.gardenPlans = [{ ...plan, updatedAt: t0 }];
    const before = parseBackup((await buildBackup()).json);
    db.plants = []; db.gardenPlans = [];
    noteDeleted('plants', ['p1'], '2026-01-05T00:00:00.000Z'); noteDeleted('gardenPlans', ['gp1'], '2026-01-05T00:00:00.000Z');
    const fromA = parseBackup((await buildBackup()).json);
    expect(Object.keys(fromA.deleted ?? {})).toEqual(['plants:p1', 'gardenPlans:gp1']);
    // device B (still has both, its plan edited after the deletion) pulls A's backup
    delete store['pdk-deleted'];
    db.plants = [{ ...plant, updatedAt: t0 }]; db.gardenPlans = [{ ...plan, name: 'später bearbeitet', updatedAt: '2026-01-06T00:00:00.000Z' }];
    await applyBackup(fromA, { keepNewer: true });
    expect(db.plants).toHaveLength(0);                       // gone on B too
    expect(db.gardenPlans.map(g => g.name)).toEqual(['später bearbeitet']); // edited after the deletion: stays
    expect(readDeletions()['plants:p1']).toBe('2026-01-05T00:00:00.000Z');  // B carries the mark on
    // an older backup pulled again does not bring the plant back …
    await applyBackup(before, { keepNewer: true });
    expect(db.plants).toHaveLength(0);
    // … a deliberate file restore does
    await applyBackup(before);
    expect(db.plants.map(p => p.id)).toEqual(['p1']);
  });

  it('accepts a backup without plants', async () => {
    db.plants = [];
    const parsed = parseBackup((await buildBackup()).json);
    expect(parsed.plants).toEqual([]);
    expect(backupIsEmpty(parsed)).toBe(false);
    expect(parsed.gardenPlans).toHaveLength(1);
  });

  it('reads old backups and bare plant arrays, and calls unrelated JSON empty', () => {
    const old = parseBackup(JSON.stringify({ version: 1, plants: [plant], guilds: [pc] }));
    expect(old.polycultures).toHaveLength(1);
    expect(old.varietyLists).toEqual([]);
    expect(old.views).toBeUndefined();
    expect(parseBackup(JSON.stringify([plant])).plants).toHaveLength(1);
    expect(backupIsEmpty(parseBackup('{"foo":1}'))).toBe(true);
    expect(backupIsEmpty(parseBackup('42'))).toBe(true);
  });

  it('drops views of plans the backup does not contain and broken variety entries', () => {
    const parsed = parseBackup(JSON.stringify({
      gardenPlans: [plan], views: { gp1: view, nope: view },
      varietyLists: [{ ...csvList, entries: [{ name: 'Boskoop', species: 'malus domestica' }, { name: '', species: 'x' }, 7] }, { id: 'empty', entries: [] }],
    }));
    expect(Object.keys(parsed.views ?? {})).toEqual(['gp1']);
    expect(parsed.varietyLists).toHaveLength(1);
    expect(parsed.varietyLists[0].entries).toEqual([{ name: 'Boskoop', species: 'malus domestica' }]);
  });

  it('fingerprint follows the data, not the time or the view', async () => {
    const a = await buildBackup();
    store[planViewKey('gp1')] = JSON.stringify({ ...view, mode: '3d' });
    const b = await buildBackup();
    expect(b.fingerprint).toBe(a.fingerprint);
    db.plants = [{ ...plant, commonName: 'Kulturapfel' }];
    expect((await buildBackup()).fingerprint).not.toBe(a.fingerprint);
  });
});

describe('auto-sync (WebDAV)', () => {
  const creds = { url: 'https://dav.example/backup.json', user: 'u', pass: 'p' };
  /** A fake WebDAV server holding one file. */
  function server(initial: string | null = null, putStatus = 201) {
    const state = { body: initial, puts: 0, gets: 0 };
    vi.stubGlobal('fetch', vi.fn(async (_url: string, init: RequestInit = {}) => {
      if (init.method === 'PUT') {
        state.puts++;
        if (putStatus >= 400) return new Response('', { status: putStatus });
        state.body = String(init.body);
        return new Response(null, { status: putStatus });
      }
      state.gets++;
      return state.body === null ? new Response('', { status: 404 }) : new Response(state.body, { status: 200 });
    }));
    return state;
  }
  function configure() {
    store['auto-sync-enabled'] = 'true';
    store['webdav-url'] = creds.url; store['webdav-user'] = creds.user; store['webdav-pass'] = creds.pass;
  }

  it('does nothing when switched off', async () => {
    const s = server();
    expect(await autoSyncIfConfigured()).toEqual({ ok: true, provider: null });
    expect(s.gets + s.puts).toBe(0);
  });

  it('uploads once, then skips while nothing changes, and uploads again after a change', async () => {
    const s = server();
    configure();
    expect(await autoSyncIfConfigured()).toEqual({ ok: true, provider: 'webdav' });
    expect(s.puts).toBe(1);
    expect(parseBackup(s.body!).plants).toHaveLength(1);

    expect(await autoSyncIfConfigured()).toMatchObject({ ok: true, skipped: true });
    expect(s.puts).toBe(1);

    db.plants = [...db.plants, { ...createEmptyPlant(), id: 'p2', latinName: 'Pyrus communis' }];
    expect(await autoSyncIfConfigured()).toEqual({ ok: true, provider: 'webdav' });
    expect(s.puts).toBe(2);
    expect(getSyncProblem()).toBeNull();
  });

  it('does not overwrite a backup another device uploaded', async () => {
    const s = server();
    configure();
    await autoSyncIfConfigured();
    const foreign = JSON.stringify({ version: 1, exportedAt: '2030-01-01T00:00:00.000Z', plants: [{ ...plant, id: 'other' }] });
    s.body = foreign;
    db.plants = [{ ...plant, commonName: 'geändert' }];

    expect(await autoSyncIfConfigured()).toMatchObject({ ok: false, conflict: true });
    expect(s.body).toBe(foreign);
    expect(getSyncProblem()).toMatchObject({ kind: 'conflict', provider: 'webdav' });

    // Reading the remote backup in resolves it: the next run uploads the merged state.
    await applyBackup(parseBackup(foreign));
    rememberPulled('webdav', foreign);
    expect(getSyncProblem()).toBeNull();
    expect(await autoSyncIfConfigured()).toEqual({ ok: true, provider: 'webdav' });
    expect(parseBackup(s.body!).plants.map(p => p.id).sort()).toEqual(['other', 'p1']);
  });

  it('a device that never synced does not overwrite an existing remote backup', async () => {
    const existing = JSON.stringify({ version: 1, exportedAt: '2026-01-01T00:00:00.000Z', plants: [plant] });
    const s = server(existing);
    configure();
    expect(await autoSyncIfConfigured()).toMatchObject({ ok: false, conflict: true });
    expect(s.puts).toBe(0);

    // An explicit upload from the settings page takes over the remote.
    await webdavPush(creds, await buildBackup());
    expect(getSyncProblem()).toBeNull();
    expect(await autoSyncIfConfigured()).toMatchObject({ ok: true, skipped: true });
  });

  it('a device that auto-synced before this check existed carries on', async () => {
    const s = server(JSON.stringify({ version: 1, exportedAt: '2026-01-01T00:00:00.000Z', plants: [plant] }));
    configure();
    store['last-auto-sync-provider'] = 'webdav';
    expect(await autoSyncIfConfigured()).toEqual({ ok: true, provider: 'webdav' });
    expect(s.puts).toBe(1);
  });

  it('keeps a failed upload visible and retries it', async () => {
    server(null, 507);
    configure();
    expect(await autoSyncIfConfigured()).toMatchObject({ ok: false, provider: 'webdav', error: 'HTTP 507' });
    expect(getSyncProblem()).toMatchObject({ kind: 'error', provider: 'webdav', message: 'HTTP 507' });

    const s = server();
    expect(await autoSyncIfConfigured()).toEqual({ ok: true, provider: 'webdav' });
    expect(s.puts).toBe(1);
    expect(getSyncProblem()).toBeNull();
  });

  it('forgets the remembered remote state with the credentials', async () => {
    server();
    configure();
    await autoSyncIfConfigured();
    forgetSyncState('webdav');
    expect(store['sync-marker-webdav']).toBeUndefined();
    expect(store['sync-fingerprint-webdav']).toBeUndefined();
  });
});

describe('auto-sync (registered target)', () => {
  /** A target that keeps its backup in memory; `on` switches it on for this device. */
  function target(id = 'extra') {
    const state = { on: true, remote: null as BuiltBackup | null, pushes: 0, fail: '' };
    registerSyncTarget({
      id, label: 'Extra-Speicher',
      enabled: () => state.on,
      remoteExportedAt: async () => state.remote?.exportedAt ?? null,
      push: async (b) => { if (state.fail) throw new Error(state.fail); state.pushes++; state.remote = b; },
    });
    return state;
  }

  it('runs before WebDAV and without the general auto-sync switch', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    store['webdav-url'] = 'https://dav.example/b.json'; store['webdav-user'] = 'u';
    const t = target();
    expect(await autoSyncIfConfigured()).toEqual({ ok: true, provider: 'extra' });
    expect(t.pushes).toBe(1);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(syncMarker('extra')).toBe(t.remote!.exportedAt);
    expect(store['last-auto-sync-provider']).toBe('extra');
    expect(syncProviderLabel('extra')).toBe('Extra-Speicher');

    expect(await autoSyncIfConfigured()).toMatchObject({ ok: true, skipped: true });
    expect(t.pushes).toBe(1);
    t.on = false;
    expect(await autoSyncIfConfigured()).toEqual({ ok: true, provider: null });
  });

  it('does not overwrite a foreign backup and keeps errors with its id', async () => {
    const t = target();
    t.remote = { json: '{}', exportedAt: '2030-01-01T00:00:00.000Z', fingerprint: 'x' };
    expect(await autoSyncIfConfigured()).toMatchObject({ ok: false, conflict: true });
    expect(t.pushes).toBe(0);
    expect(getSyncProblem()).toMatchObject({ kind: 'conflict', provider: 'extra' });

    t.remote = null; t.fail = 'HTTP 413';
    expect(await autoSyncIfConfigured()).toMatchObject({ ok: false, provider: 'extra', error: 'HTTP 413' });
    expect(getSyncProblem()).toMatchObject({ kind: 'error', provider: 'extra' });
  });

  it('retries a passing server error before showing it', async () => {
    const waits = AUTO_SYNC_RETRY_MS.splice(0, AUTO_SYNC_RETRY_MS.length, 0, 0);
    try {
      const t = target();
      let fails = 1;
      registerSyncTarget({
        id: 'extra', label: 'Extra-Speicher', enabled: () => true,
        remoteExportedAt: async () => t.remote?.exportedAt ?? null,
        push: async (b) => { if (fails-- > 0) throw new Error('HTTP 500'); t.pushes++; t.remote = b; },
      });
      expect(await autoSyncIfConfigured()).toEqual({ ok: true, provider: 'extra' });
      expect(getSyncProblem()).toBeNull();

      store['sync-fingerprint-extra'] = 'changed';
      fails = 9;
      expect(await autoSyncIfConfigured()).toMatchObject({ ok: false, error: 'HTTP 500' });
      expect(fails).toBe(6); // three tries, then the warning
      expect(getSyncProblem()).toMatchObject({ kind: 'error', provider: 'extra' });
    } finally { AUTO_SYNC_RETRY_MS.splice(0, 2, ...waits); }
  });

  it('retries an aborted request (short offline while the tab hides)', async () => {
    const waits = AUTO_SYNC_RETRY_MS.splice(0, AUTO_SYNC_RETRY_MS.length, 0, 0);
    try {
      const t = target();
      let fails = 1;
      registerSyncTarget({
        id: 'extra', label: 'Extra-Speicher', enabled: () => true,
        remoteExportedAt: async () => t.remote?.exportedAt ?? null,
        push: async (b) => { if (fails-- > 0) throw new DOMException('The operation was aborted', 'AbortError'); t.pushes++; t.remote = b; },
      });
      expect(await autoSyncIfConfigured()).toEqual({ ok: true, provider: 'extra' });
      expect(t.pushes).toBe(1);
      expect(getSyncProblem()).toBeNull();
    } finally { AUTO_SYNC_RETRY_MS.splice(0, 2, ...waits); }
  });

  it('a foreign stamp with the same content is no conflict (#607)', async () => {
    const t = target();
    const same = vi.fn(async () => true);
    registerSyncTarget({
      id: 'extra', label: 'Extra-Speicher', enabled: () => true,
      remoteExportedAt: async () => '2030-01-01T00:00:00.000Z',
      push: async (b) => { t.pushes++; t.remote = b; },
      sameAsRemote: same,
    });
    reportSyncConflict('extra');                                   // an old alarm goes too
    expect(await autoSyncIfConfigured()).toMatchObject({ ok: true, provider: 'extra', skipped: true });
    expect(same).toHaveBeenCalledOnce();
    expect(t.pushes).toBe(0);
    expect(syncMarker('extra')).toBe('2030-01-01T00:00:00.000Z');
    expect(getSyncProblem()).toBeNull();
    same.mockResolvedValue(false);
    store['sync-marker-extra'] = 'old'; delete store['sync-fingerprint-extra']; // something changed here meanwhile
    expect(await autoSyncIfConfigured()).toMatchObject({ ok: false, conflict: true });
  });

  it('a target can report a conflict; its fingerprint is readable', async () => {
    const t = target();
    await autoSyncIfConfigured();
    expect(syncFingerprint('extra')).toBe(t.remote!.fingerprint);
    reportSyncConflict('extra');
    expect(getSyncProblem()).toMatchObject({ kind: 'conflict', provider: 'extra' });
  });

  it('uploads what the target builds', async () => {
    const t = target();
    registerSyncTarget({
      id: 'extra', label: 'Extra-Speicher', enabled: () => true,
      build: async () => ({ json: '{"own":1}', exportedAt: '2026-05-05T00:00:00.000Z', fingerprint: 'own' }),
      remoteExportedAt: async () => null,
      push: async (b) => { t.remote = b; },
    });
    await autoSyncIfConfigured();
    expect(t.remote?.json).toBe('{"own":1}');
    expect(store['sync-fingerprint-extra']).toBe('own');
  });
});
