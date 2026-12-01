import L from 'leaflet';
import { createBaseMap, sourceLayer, wireToolbar, attachSurroundings, handleIcon, DEFAULT_CENTER, type BaseMap } from './gartenplan-leaflet';
import type { Lang } from './i18n/core';
import type { TileSource } from './gartenplan-background';

// "Fläche auf der Karte zeichnen": the boundary is clicked directly onto a
// Leaflet map, so the plan is located and north-up from the start —
// gartenplan-geo.ts' planFromLatLngPolygon() turns the clicked corners into
// plan size, anchor and boundary. Vertices stay draggable for fine-tuning;
// clicking the first vertex again closes the shape.

export interface LatLon { lat: number; lon: number; }

export interface MapDrawer {
  points(): LatLon[];
  undo(): void;
  clear(): void;
  /** Replaces the clicked corners (e.g. a parcel's outline from a module). */
  setPoints(p: LatLon[]): void;
  /** A click on the map goes to `fn` first; when it returns true no corner is set. null = corners again. */
  onMapClick(fn: ((p: LatLon) => boolean) | null): void;
  /** A right click / long press on the map (null = none). */
  onMapContextMenu(fn: ((p: LatLon) => void) | null): void;
  /** A popup with `html` at `p` (null = close it). */
  showInfo(p: LatLon, html: string | null): void;
  /** A see-through layer over the base map, asked again for the map centre after each move (null = none). */
  setOverlay(fn: ((center: LatLon) => TileSource | null) | null): void;
  /** Re-measure after the container became visible or changed size. */
  refresh(): void;
  destroy(): void;
}

export interface MapDrawerOptions {
  center: LatLon | null;
  lang: Lang;
  t: (key: string) => string;
  onChange(count: number): void;
  onClose(): void;   // first vertex clicked again with ≥ 3 points
}

function $(id: string) { return document.getElementById(id)!; }

export function createMapDrawer(el: HTMLElement, opts: MapDrawerOptions): MapDrawer {
  const base: BaseMap = createBaseMap(el);
  const m = base.map;
  m.setView(opts.center ? [opts.center.lat, opts.center.lon] : DEFAULT_CENTER, opts.center ? 19 : 6);
  const unwire = wireToolbar(base, {
    form: $('mapdraw-search-form') as HTMLFormElement,
    query: $('mapdraw-query') as HTMLInputElement,
    searchBtn: $('mapdraw-search-btn') as HTMLButtonElement,
    myPosBtn: $('mapdraw-mypos') as HTMLButtonElement,
    status: $('mapdraw-status'),
    layerRadios: document.querySelectorAll<HTMLInputElement>('input[name="mapdraw-layer"]'),
  }, opts.lang, opts.t);
  const unwireSurr = attachSurroundings(m, { buildings: $('mapdraw-surr-buildings') as HTMLInputElement, forest: $('mapdraw-surr-forest') as HTMLInputElement, hint: $('mapdraw-surr-hint') }, opts.t);

  let pts: L.LatLng[] = [];
  const shapes = L.layerGroup().addTo(m);

  function redraw() {
    shapes.clearLayers();
    if (pts.length >= 3) L.polygon(pts, { color: '#15803d', weight: 3, fillOpacity: 0.15, interactive: false }).addTo(shapes);
    else if (pts.length === 2) L.polyline(pts, { color: '#15803d', weight: 3, interactive: false }).addTo(shapes);
    pts.forEach((p, i) => {
      const mk = L.marker(p, { draggable: true, icon: handleIcon(i === 0 ? 'locate-handle-rot' : 'locate-handle-origin') }).addTo(shapes);
      mk.on('drag', () => { pts[i] = mk.getLatLng(); });
      mk.on('dragend', redraw);
      if (i === 0) mk.on('click', () => { if (pts.length >= 3) opts.onClose(); });
    });
    opts.onChange(pts.length);
  }

  let clickHook: ((p: LatLon) => boolean) | null = null;
  const onClick = (e: L.LeafletMouseEvent) => {
    if (clickHook?.({ lat: e.latlng.lat, lon: e.latlng.lng })) return;
    pts.push(e.latlng); redraw();
  };
  m.on('click', onClick);
  let ctxHook: ((p: LatLon) => void) | null = null;
  const onCtx = (e: L.LeafletMouseEvent) => { if (ctxHook) { e.originalEvent?.preventDefault(); ctxHook({ lat: e.latlng.lat, lon: e.latlng.lng }); } };
  m.on('contextmenu', onCtx);
  const popup = L.popup({ maxWidth: 300, autoPanPadding: [20, 20] });

  if (!m.getPane('drawOverlay')) m.createPane('drawOverlay').style.zIndex = '405'; // above the base map, below buildings/forest
  let overlayFn: ((center: LatLon) => TileSource | null) | null = null;
  let overlay: L.TileLayer | null = null, overlayUrl = '';
  const applyOverlay = () => {
    const c = m.getCenter();
    const src = overlayFn?.({ lat: c.lat, lon: c.lng }) ?? null;
    if ((src?.url ?? '') === overlayUrl) return;
    if (overlay) m.removeLayer(overlay);
    overlayUrl = src?.url ?? '';
    overlay = src ? sourceLayer(src, { pane: 'drawOverlay', opacity: 0.9 }).addTo(m) : null;
  };
  m.on('moveend', applyOverlay);

  return {
    points: () => pts.map(p => ({ lat: p.lat, lon: p.lng })),
    undo() { pts.pop(); redraw(); },
    clear() { pts = []; redraw(); },
    setPoints(p) { pts = p.map(q => L.latLng(q.lat, q.lon)); redraw(); if (pts.length) m.fitBounds(L.latLngBounds(pts), { maxZoom: 19, padding: [30, 30] }); },
    onMapClick(fn) { clickHook = fn; },
    onMapContextMenu(fn) { ctxHook = fn; },
    showInfo(p, html) { if (html === null) m.closePopup(popup); else popup.setLatLng([p.lat, p.lon]).setContent(html).openOn(m); },
    setOverlay(fn) { overlayFn = fn; applyOverlay(); },
    refresh() { m.invalidateSize(); },
    destroy() { m.off('click', onClick); m.off('moveend', applyOverlay); m.off('contextmenu', onCtx); unwire(); unwireSurr(); m.remove(); },
  };
}
