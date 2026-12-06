// Whether the code this page runs is still the current build (#854). public/sw.js keeps one shell cache
// (pgd-<build>) holding the build's hashed files; once a newer worker took over, a page whose own scripts
// and styles are missing from it came from an older build. A page fetched from the network just before the
// worker switched is current, so it must not offer "reload".

const NOT_SHELL = ['pgd-runtime', 'pgd-images'];

/** The page switches to a new worker as it starts activating; the old shell is gone only once it is activated. */
function activated(): Promise<void> {
  const sw = navigator.serviceWorker?.controller;
  if (!sw || sw.state === 'activated') return Promise.resolve();
  return new Promise(resolve => {
    const on = () => { if (sw.state === 'activated' || sw.state === 'redundant') { sw.removeEventListener('statechange', on); resolve(); } };
    sw.addEventListener('statechange', on);
  });
}

export async function pageOutdated(): Promise<boolean> {
  try {
    await activated();
    const shells = (await caches.keys()).filter(k => k.startsWith('pgd-') && !NOT_SHELL.includes(k));
    if (shells.length !== 1) return false;   // none yet, or the old one could not be dropped: no guess
    const shell = await caches.open(shells[0]);
    const own = [...document.querySelectorAll('script[src^="/_astro/"], link[rel="stylesheet"][href^="/_astro/"]')]
      .map(el => el.getAttribute('src') ?? el.getAttribute('href')!);
    return (await Promise.all(own.map(u => shell.match(u)))).some(r => !r);
  } catch { return false; }
}
