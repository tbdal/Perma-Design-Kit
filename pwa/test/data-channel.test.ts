import { describe, expect, it, vi } from 'vitest';
import { holdsData, staleAction } from '../src/lib/data-channel';

describe('pages that hold data from IndexedDB (#754)', () => {
  it('the app pages do', () => {
    for (const p of ['/', '/gartenplan/', '/polykulturen', '/settings/', '/teilen/']) expect(holdsData(p, '')).toBe(true);
    expect(holdsData('/intern/', '#steckbriefe')).toBe(true);
  });
  it('text pages and the Werkstatt do not, so they are not reloaded for a change elsewhere', () => {
    for (const p of ['/hilfe/', '/impressum', '/admin/', '/anmelden/']) expect(holdsData(p, '')).toBe(false);
    expect(holdsData('/intern/', '#aufgaben')).toBe(false);
    expect(holdsData('/intern/', '#doku:kapitel')).toBe(false);
  });
});

describe('reaction to a change made in another tab', () => {
  it('a hidden tab reloads when the user returns', () => {
    expect(staleAction(true, false)).toBe('reload-on-return');
  });
  it('a tab in view only offers the reload', () => {
    expect(staleAction(false, false)).toBe('offer');
  });
  it('an open dialog is never thrown away by a reload', () => {
    expect(staleAction(true, true)).toBe('offer');
    expect(staleAction(false, true)).toBe('offer');
  });
});

describe('a page restored from the back/forward cache (#854)', () => {
  it('reloads only when another tab wrote meanwhile', async () => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); } });
    vi.resetModules();
    const ch = await import('../src/lib/data-channel');
    expect(ch.changedSinceLoad()).toBe(false);
    ch.announceChange();                      // its own write
    expect(ch.changedSinceLoad()).toBe(false);
    store.set('pdk-data-rev', 'other-tab');   // another tab's
    expect(ch.changedSinceLoad()).toBe(true);
    vi.unstubAllGlobals();
  });
  it('without localStorage it reloads, to be safe', async () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } });
    vi.resetModules();
    const ch = await import('../src/lib/data-channel');
    expect(ch.changedSinceLoad()).toBe(true);
    vi.unstubAllGlobals();
  });
});
