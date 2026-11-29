import { afterEach, describe, expect, it, vi } from 'vitest';
import { saveFile, savePath } from '../src/lib/save-file';

describe('savePath', () => {
  it('installed app with file sharing: share sheet', () => {
    expect(savePath({ standalone: true, ios: true, canShareFiles: true })).toBe('share');
    expect(savePath({ standalone: true, ios: false, canShareFiles: true })).toBe('share');
  });
  it('iOS Safari tab with file sharing: share sheet', () => {
    expect(savePath({ standalone: false, ios: true, canShareFiles: true })).toBe('share');
  });
  it('desktop browser: download, even if it could share', () => {
    expect(savePath({ standalone: false, ios: false, canShareFiles: true })).toBe('download');
    expect(savePath({ standalone: false, ios: false, canShareFiles: false })).toBe('download');
  });
  it('installed iOS app without file sharing: never a silent download', () => {
    expect(savePath({ standalone: true, ios: true, canShareFiles: false })).toBe('fallback');
  });
  it('Firefox on Android: the server relay as installed app, the normal download in the browser (#739)', () => {
    expect(savePath({ standalone: true, ios: false, canShareFiles: false, firefoxAndroid: true })).toBe('relay');
    expect(savePath({ standalone: false, ios: false, canShareFiles: false, firefoxAndroid: true })).toBe('download');
  });
});

describe('saveFile picks the path from matchMedia/navigator', () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

  function stub(opts: { standalone: boolean; ua: string; canShare: boolean; share?: () => Promise<void> }) {
    const share = vi.fn(opts.share ?? (async () => {}));
    vi.stubGlobal('window', { matchMedia: (q: string) => ({ matches: opts.standalone && q.includes('standalone') }) });
    vi.stubGlobal('navigator', { userAgent: opts.ua, platform: '', maxTouchPoints: 0, share, canShare: () => opts.canShare });
    const click = vi.fn();
    const a = { click, remove: vi.fn(), href: '', download: '', rel: '' };
    vi.stubGlobal('document', { createElement: () => a, body: { append: vi.fn() } });
    const revoke = vi.fn();
    vi.stubGlobal('URL', { createObjectURL: () => 'blob:x', revokeObjectURL: revoke });
    return { share, click, a, revoke };
  }
  const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X)';
  const DESKTOP = 'Mozilla/5.0 (X11; Linux x86_64) Chrome/140';

  it('installed iPhone app opens the share sheet with the file', async () => {
    const s = stub({ standalone: true, ua: IPHONE, canShare: true });
    expect(await saveFile(new Blob(['{}'], { type: 'application/json' }), 'b.json')).toBe(true);
    expect(s.share).toHaveBeenCalledOnce();
    expect((s.share.mock.calls[0] as unknown as [{ files: File[] }])[0].files[0].name).toBe('b.json');
    expect(s.click).not.toHaveBeenCalled();
  });

  it('closing the share sheet reports nothing saved', async () => {
    stub({ standalone: true, ua: IPHONE, canShare: true, share: async () => { throw Object.assign(new Error('x'), { name: 'AbortError' }); } });
    expect(await saveFile(new Blob(['{}']), 'b.json')).toBe(false);
  });

  it('desktop downloads and frees the URL only later', async () => {
    vi.useFakeTimers();
    const s = stub({ standalone: false, ua: DESKTOP, canShare: true });
    await saveFile(new Blob(['a;b']), 'p.csv');
    expect(s.share).not.toHaveBeenCalled();
    expect(s.click).toHaveBeenCalledOnce();
    expect(s.a.download).toBe('p.csv');
    expect(s.revoke).not.toHaveBeenCalled();
    vi.advanceTimersByTime(60_000);
    expect(s.revoke).toHaveBeenCalledOnce();
  });

  it('Firefox as Android app uploads the file and offers the link to open in the browser', async () => {
    stub({ standalone: true, ua: 'Mozilla/5.0 (Android 15; Mobile; rv:145.0) Gecko/145.0 Firefox/145.0', canShare: false });
    const fetch = vi.fn(async () => ({ ok: true, json: async () => ({ url: '/api/datei/abc/m.pdf' }) }));
    vi.stubGlobal('fetch', fetch);
    const els: any[] = [];
    const el = () => { const e: any = { dataset: {}, setAttribute: vi.fn(), append: vi.fn(), prepend: vi.fn(), addEventListener: vi.fn(), showModal: vi.fn(), focus: vi.fn(), className: '' }; els.push(e); return e; };
    vi.stubGlobal('document', { createElement: el, body: { append: vi.fn() } });
    vi.stubGlobal('location', { origin: 'https://dev.example' });
    await saveFile(new Blob(['x'], { type: 'application/pdf' }), 'm.pdf');
    expect((fetch.mock.calls[0] as unknown as [string])[0]).toBe('/api/datei?name=m.pdf');
    expect(els.some(e => e.dataset.saveFile === 'relay')).toBe(true);
    expect(els.find(e => 'readOnly' in e).value).toBe('https://dev.example/api/datei/abc/m.pdf');
    // a link on another host (outside the app's scope) stays as it is
    fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ url: 'https://files.example/dev/api/datei/abc/m.pdf' }) });
    els.length = 0;
    await saveFile(new Blob(['x'], { type: 'application/pdf' }), 'm.pdf');
    expect(els.find(e => 'readOnly' in e).value).toBe('https://files.example/dev/api/datei/abc/m.pdf');
  });

  it('a failing share outside iOS falls back to the download', async () => {
    const s = stub({ standalone: true, ua: DESKTOP, canShare: true, share: async () => { throw new Error('nope'); } });
    await saveFile(new Blob(['x']), 'x.pdf');
    expect(s.click).toHaveBeenCalledOnce();
  });
});
