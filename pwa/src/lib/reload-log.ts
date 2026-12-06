// Why the page reloaded by itself (#754): every automatic reload goes through reloadFor(), which keeps
// the reason (last 20, this device only). In team mode the next page load shows it briefly, and
// Einstellungen/Werkstatt can read the list with reloadLog().
const KEY = 'pdk-reload-log';
const MAX = 20;

export interface ReloadEntry { at: string; reason: string; path: string }

export function reloadLog(): ReloadEntry[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}

function note(reason: string): void {
  try {
    const log = [...reloadLog(), { at: new Date().toISOString(), reason, path: location.pathname + location.hash }].slice(-MAX);
    localStorage.setItem(KEY, JSON.stringify(log));
  } catch { /* storage full or blocked */ }
}

/** Notes the reason, then reloads. Every reload the app makes goes through here. */
export function reloadFor(reason: string): void {
  note(reason);
  location.reload();
}

/** A reload the app did not make (#854): the browser threw the page away in the background (memory on a
 *  phone, often after 3D) and loaded it anew, or it was reloaded by hand or by pulling the page down.
 *  Logged too, so the team note names every reload. Call before freshReload(). */
export function noteBrowserReload(): void {
  const discarded = !!(document as Document & { wasDiscarded?: boolean }).wasDiscarded;
  const nav = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (!discarded && nav?.type !== 'reload') return;
  const last = reloadLog().at(-1);
  if (last && Date.now() - Date.parse(last.at) <= 15_000) return;   // the app's own, just now
  note(discarded ? 'Browser hat die Seite im Hintergrund verworfen (Speicher knapp)' : 'Nicht von der App: von Hand, durch Herunterziehen oder vom Browser');
}

/** The reason of a reload that happened just now (≤ 15 s ago), once. */
export function freshReload(now = Date.now()): ReloadEntry | null {
  const last = reloadLog().at(-1);
  if (!last) return null;
  try { if (sessionStorage.getItem('pdk-reload-seen') === last.at) return null; sessionStorage.setItem('pdk-reload-seen', last.at); } catch { /* ignore */ }
  return now - Date.parse(last.at) <= 15_000 ? last : null;
}
