// Tells the app's other tabs that the data in IndexedDB changed. Every page
// keeps what it shows in memory and writes whole records back, so a tab that
// was opened earlier would overwrite newer changes with its old copy.
// db.ts announces each write; Layout.astro reacts (reload on return to the
// tab, or a banner while it is in view). A tab never hears its own messages.

const CHANNEL = 'pdk-data';

let channel: BroadcastChannel | null | undefined;

function open(): BroadcastChannel | null {
  if (channel === undefined) {
    try { channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(CHANNEL); } catch { channel = null; }
  }
  return channel;
}

// A page frozen in the back/forward cache misses the messages; the last write's stamp in localStorage tells
// it afterwards whether anything changed meanwhile, so it reloads only then (#854).
const REV_KEY = 'pdk-data-rev';
const readRev = (): string | null => { try { return localStorage.getItem(REV_KEY) ?? ''; } catch { return null; } };
let knownRev = readRev();

/** Called by db.ts after every write. */
export function announceChange(): void {
  try { knownRev = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; localStorage.setItem(REV_KEY, knownRev); } catch { /* blocked: changedSinceLoad() says yes */ }
  try { open()?.postMessage('changed'); } catch { /* channel closed */ }
}

/** Whether another tab wrote since this page loaded or last wrote itself. Without localStorage: yes, to be safe. */
export function changedSinceLoad(): boolean {
  const rev = readRev();
  return rev === null || rev !== knownRev;
}

/** Runs `cb` whenever another tab of the app has written data. */
export function onForeignChange(cb: () => void): void {
  open()?.addEventListener('message', () => cb());
}

/** What a tab does about a change made elsewhere: a hidden tab reloads when
 *  the user returns to it; a tab in view — or one with a dialog open, where a
 *  reload would throw away what is being typed — only offers the reload. */
export function staleAction(hidden: boolean, dialogOpen: boolean): 'reload-on-return' | 'offer' {
  return hidden && !dialogOpen ? 'reload-on-return' : 'offer';
}

/** Pages that keep nothing from IndexedDB in memory (text, login, admin, Werkstatt): a change in another
 *  tab cannot be overwritten from them, so they are not reloaded for it (#754). */
const NO_DATA_PAGES = ['/hilfe', '/impressum', '/datenschutz', '/unterstuetzen', '/anmelden', '/fehler-melden', '/beta', '/admin'];
const NO_DATA_INTERN = ['#aufgaben', '#changelog', '#dateien', '#doku'];
export function holdsData(path: string, hash: string): boolean {
  const p = path.replace(/\/+$/, '') || '/';
  if (NO_DATA_PAGES.includes(p)) return false;
  if (p === '/intern') return !NO_DATA_INTERN.some(h => hash === h || hash.startsWith(`${h}:`));
  return true;
}
