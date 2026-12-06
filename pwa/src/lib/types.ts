import { newId } from './id';

// ── Polycultures ────────────────────────────────────────────────────────────

export type PolycultureRole =
  | 'companion'      // allgemeiner Begleiter
  | 'groundCover'    // Bodendecker
  | 'nFixer'         // Stickstoff-Fixierer
  | 'mineralFixer'   // Mineralien-Sammler / Tiefwurzler
  | 'insectary'      // Insektenpflanze (Bestäuber, Nützlinge)
  | 'pestConfuser'   // Schädlings-Konfusor (Duft / Abwehr)
  | 'fruitProducer'  // Obst-/Beerenträger neben dem Anker
  | 'other';

export const ROLE_LABEL: Record<PolycultureRole, string> = {
  companion:     'Begleiter',
  groundCover:   'Bodendecker',
  nFixer:        'Stickstoff-Fixierer',
  mineralFixer:  'Mineraliensammler',
  insectary:     'Insektenpflanze',
  pestConfuser:  'Duftverwirrer',
  fruitProducer: 'Obst/Beere',
  other:         'Sonstiges',
};

// Welche PlantData-Boolean-Felder eine Pflanze qualifizieren, eine Rolle zu füllen.
// Verwendet im mechanischen Vorschlags-Filter.
export const ROLE_REQUIREMENT: Record<PolycultureRole, (keyof PlantData)[]> = {
  companion:     [],
  groundCover:   ['groundCover'],
  nFixer:        ['nitrogenFix'],
  mineralFixer:  ['mineralFix'],
  insectary:     ['insects'],
  pestConfuser:  ['pest'],
  fruitProducer: ['eatable'],
  other:         [],
};

export interface PolycultureMember {
  plantId: string;
  role: PolycultureRole;
  notes: string;
  /** Own arrangement: metres from the anchor (x east, y south); placing the polyculture in a plan keeps it. */
  dxM?: number;
  dyM?: number;
}

export interface Polyculture {
  id: string;
  name: string;
  description: string;
  anchorPlantId: string | null;
  members: PolycultureMember[];
  notes: string;
  /** "Agroforst" (#563): a planting pattern along a row (x along the row, y across it); the planner's row and curve
   *  tools repeat it along a line. Absent = an ordinary polyculture. */
  kind?: 'agroforst';
  /** Grid of the arrangement's mini map (m), also the gap between two repeats of an agroforestry pattern; default 1. */
  gridM?: number;
  createdAt: string;
  updatedAt: string;
}

export function createEmptyPolyculture(): Polyculture {
  const now = new Date().toISOString();
  return {
    id: newId(),
    name: '',
    description: '',
    anchorPlantId: null,
    members: [],
    notes: '',
    createdAt: now,
    updatedAt: now,
  };
}

// ── Garden plans ────────────────────────────────────────────────────────────

export interface GardenPlanPoint { xM: number; yM: number; }

export interface GardenPlanPlacement {
  id: string;        // own id — a plant can be placed more than once (e.g. a row of carrots)
  plantId: string;
  xM: number;
  yM: number;
  notes: string;
  /** Construction phase: planted this many years after the plan's start (lib/phases.ts); absent = 0. */
  phaseYear?: number;
  /** Calendar year it was really planted outside; absent = only planned. */
  plantedYear?: number;
  /** Calendar year it died or was removed (Werkstatt #190); greyed on the map, out of yield and care from then on. */
  diedYear?: number;
  /** Optional exact days (YYYY-MM-DD) of planting and death; the year fields stay the ones that count. */
  plantedDate?: string;
  diedDate?: string;
  /** Set when placed as a polyculture package: the polyculture and the id shared by that package's placements. */
  polycultureId?: string;
  packageId?: string;
}

/** Where the plan sits on Earth — only drives the map background, the plan
 *  itself stays in local meters. `rotationDeg` is measured clockwise from
 *  geographic north to the plan's "up" direction (−y); 0 = plan faces north. */
export interface GardenPlanGeo {
  lat: number;               // position of plan point 0,0
  lon: number;
  rotationDeg: number;
  basemap: 'none' | 'osm' | 'sat' | 'ortho' | 'mapbox' | 'extra'; // ortho = official aerial photo where covered (ortho-sources.ts), else 'sat'; extra = one a module set (setExtraTiles), else OSM
  opacity: number;           // 0..1
}

/** A named, colored polygon drawn onto the plan (bed, pond, path, house…). */
export interface GardenPlanArea {
  id: string;
  name: string;
  color: string;             // #rrggbb
  points: GardenPlanPoint[]; // ≥ 3, plan meters
  /** Soil of this area (#600); absent = the plot's (GardenPlan.soil). */
  soil?: import('./soil').Soil;
  /** Kind of area from a fixed list (Flurstück, Feldblock, Schlag, Gehölzstreifen …; #740); absent = not set. */
  art?: string;
  /** Official id when the outline came from an authority (Flurstückskennzeichen, FLIK; #740): outline read-only until released. */
  kennung?: string;
  /** Where the outline came from, e.g. "ALKIS Sachsen-Anhalt, 29.11.2026" (#740). */
  quelle?: string;
  /** Main agricultural use as the farm registers it (Hauptbodennutzung, #744): arable land, permanent grassland,
   *  permanent crop, or not farmland; absent = not stated. Funding checks look at it. */
  nutzung?: 'acker' | 'gruenland' | 'dauerkultur' | 'keine';
  /** Free key/value data of the area (Sachdaten, e.g. from imported geodata or a land register); absent = none. */
  daten?: Record<string, string>;
}

export interface GardenPlan {
  id: string;
  name: string;
  description: string;
  polycultureId: string | null;  // one-time prefill source only — no ongoing sync
  areaWidthM: number;
  areaHeightM: number;
  gridSpacingM: number;          // 0.1 | 0.5 | 1 | 2
  /** Meter lines shown in the plan (chosen when the plan was made); absent = the device's last choice. */
  showGrid?: boolean;
  /** Pinned to the top of the plan list (favourite). */
  pinned?: boolean;
  /** Grid lines turned clockwise by this many degrees (−45…45), e.g. along
   *  a slanted plot; absent/0 = along the plan axes. Only the grid turns. */
  gridRotationDeg?: number;
  boundary: GardenPlanPoint[];   // polygon vertices, meters, plan-local origin (top-left)
  placements: GardenPlanPlacement[];
  yearsSincePlanting: number;    // last slider position — persisted so reopening restores the view
  notes: string;
  geo: GardenPlanGeo | null;     // null = not located, no map background
  areas: GardenPlanArea[];
  /** Price per piece (EUR) per plantId, for the shopping list. */
  plantPrices?: Record<string, number>;
  /** Calendar year of the first planting — labels the construction phases. */
  startYear?: number;
  /** Permaculture zones around a centre (lib/zones-sectors.ts); absent = never set up. */
  zones?: import('./zones-sectors').PlanZones;
  /** Soil of the plot, for everything outside an area with its own soil (#600). */
  soil?: import('./soil').Soil;
  /** Climate outlook the plan's hints and suggestions use (#530); absent = DEFAULT_SCENARIO. */
  climateScenario?: import('./site-climate').ClimateScenario;
  /** How far all coordinates moved since the plan was made, because it grew to the left or up
   *  (gartenplan-extent.ts); lets a merge of two devices' copies line them up first. Absent = 0, 0. */
  originShiftM?: GardenPlanPoint;
  /** Data of optional modules (expert-api.ts setPluginData), by feature id;
   *  plain JSON, travels with backups and share links. */
  ext?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export function createEmptyGardenPlan(): GardenPlan {
  const now = new Date().toISOString();
  return {
    id: newId(),
    name: '',
    description: '',
    polycultureId: null,
    areaWidthM: 10,
    areaHeightM: 10,
    gridSpacingM: 1,
    boundary: [],
    placements: [],
    yearsSincePlanting: 0,
    notes: '',
    geo: null,
    areas: [],
    createdAt: now,
    updatedAt: now,
  };
}

// ── Data sources ────────────────────────────────────────────────────────────

export type DataSource = 'wikidata' | 'pfaf' | 'efg' | 'naturadb' | 'manual' | 'csv' | 'sample';

/** Growth forms = layers: Baum, Strauch, Kraut, Kletterpflanze, Rhizom/Wurzel. */
export const PLANT_HABITS = ['tree', 'shrub', 'herb', 'climber', 'rhizo'] as const;
export type PlantHabit = typeof PLANT_HABITS[number] | '';

/** Maps free-text growth forms (PFAF "deciduous Shrub", "Bulb", EFG "Vine (l)",
 *  CSV "Strauch") to a habit; '' when unrecognised. */
export function parseHabit(raw: unknown): PlantHabit {
  const s = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (!s) return '';
  if ((PLANT_HABITS as readonly string[]).includes(s)) return s as PlantHabit;
  if (/climber|vine|kletter|liane/.test(s)) return 'climber';
  if (/rhizo|wurzel|root|bulb|corm|tuber|knolle|zwiebel|geophyt/.test(s)) return 'rhizo';
  if (/tree|baum/.test(s)) return 'tree';
  if (/shrub|strauch|bamboo|bambus/.test(s)) return 'shrub';
  if (/herb|kraut|perennial|annual|biennial|fern|staude|farn|einjährig|zweijährig/.test(s)) return 'herb';
  return '';
}

export const SOURCE_LABEL: Record<DataSource, string> = {
  wikidata: 'Wikidata',
  pfaf:     'PFAF',
  efg:      'Edible Forest Gardens',
  naturadb: 'NaturaDB',
  manual:   'Manuell',
  csv:      'CSV',
  sample:   'Beispiel',
};

/** Source names that differ in English (the others are proper names). */
const SOURCE_LABEL_EN: Partial<Record<DataSource, string>> = { manual: 'Manual', sample: 'Sample' };

/** Name of a data source in the interface language ("Manuell" / "Manual"). */
export function sourceLabel(source: DataSource, lang: string): string {
  return (lang === 'en' && SOURCE_LABEL_EN[source]) || SOURCE_LABEL[source];
}

export const SOURCE_COLOR: Record<DataSource, string> = {
  wikidata: 'bg-blue-100 text-blue-700',
  efg:      'bg-amber-100 text-amber-800',
  pfaf:     'bg-green-100 text-green-700',
  naturadb: 'bg-orange-100 text-orange-700',
  manual:   'bg-stone-100 text-stone-600',
  csv:      'bg-purple-100 text-purple-700',
  sample:   'bg-teal-100 text-teal-700',
};

/** True if any field on this plant was populated from the given source — used to
 *  decide whether a card needs that source's attribution (e.g. PFAF's CC BY 4.0). */
export function hasSource(plant: { _sources?: Partial<Record<string, DataSource>> }, source: DataSource): boolean {
  return !!plant._sources && Object.values(plant._sources).includes(source);
}

/** Credit for each published source a plant's data comes from — printed on
 *  cards and discs (PFAF's CC BY 4.0 requires it; the Edible Forest Gardens
 *  book is credited the same way). `short` for very narrow spaces. */
export function dataCredits(plant: { _sources?: Partial<Record<string, DataSource>> }, short = false): string[] {
  const credits: string[] = [];
  if (hasSource(plant, 'pfaf')) credits.push(short ? 'PFAF.org CC BY 4.0' : 'PFAF.org (CC BY 4.0)');
  if (hasSource(plant, 'efg')) credits.push(short ? 'Jacke & Toensmeier' : 'Jacke & Toensmeier, Edible Forest Gardens');
  return credits;
}

export interface PlantData {
  id: string;
  latinName: string;
  commonName: string;
  /** English common name, shown instead of commonName when the UI language is English. */
  commonNameEn: string;
  // User-chosen cultivar/variety name (e.g. "Black Krim") — never filled by
  // Wikidata/PFAF, purely a manual field for the grower's own record.
  varietyName: string;
  // Free-form personal notes, manual only, never filled by any import path.
  notes: string;
  // User-defined group names (e.g. "Vorgarten", "Waldgarten Nord") a plant is
  // sorted into — free-form, manual only, a plant can belong to several.
  groups: string[];
  // Dimensions
  heightM: number | null;
  widthM: number | null;
  // Scores (0-5)
  eatableScore: number;
  medsScore: number;
  materialScore: number;
  // Human usages (boolean)
  eatable: boolean;
  culinaric: boolean;
  meds: boolean;
  material: boolean;
  fodder: boolean;
  fuel: boolean;
  wood: boolean;
  fiber: boolean;
  // Ecosystem functions
  nitrogenFix: boolean;
  mineralFix: boolean;
  groundCover: boolean;
  insects: boolean;
  pest: boolean;
  animalProtection: boolean;
  windBreaking: boolean;
  windBreakingOnSea: boolean;
  // Sun preference
  sunFull: boolean;
  sunMid: boolean;
  sunShadow: boolean;
  // Water preference
  waterDry: boolean;
  waterMid: boolean;
  waterWet: boolean;
  // Soil pH
  phVeryAcid: boolean;
  phAcid: boolean;
  phNeutral: boolean;
  phAlkaline: boolean;
  phVeryAlkaline: boolean;
  // Soil texture and character (PFAF "Suitable for: light (sandy), medium (loamy) and heavy (clay) soils …", #600)
  soilLight: boolean;
  soilMedium: boolean;
  soilHeavy: boolean;
  /** "prefers well-drained soil": takes no waterlogging. */
  soilWellDrained: boolean;
  /** "can grow in nutritionally poor soil". */
  soilPoor: boolean;
  // Growth speed
  growSpeedLow: boolean;
  growSpeedMid: boolean;
  growSpeedHigh: boolean;
  // Growth form as stated by PFAF/EFG or the user ('' = unknown). Drives the
  // layer (Baum/Strauch/Kraut); height is only the fallback.
  habit: PlantHabit;
  // Climate
  climateZone: string;
  // Phenology - months 0-11
  fruitMonths: boolean[];
  flowerMonths: boolean[];
  // Image
  imageUrl: string;
  // Attribution line for imageUrl (author · license · source), required by
  // most Wikimedia Commons licenses (CC BY / CC BY-SA) wherever the image is shown.
  imageCredit: string;
  // Number of times to print this plant's card (0 = excluded from exports, default 1)
  printCount: number;
  // When the plant was added (ISO). '' for plants from before this field
  // existed — they sort last under "Zuletzt hinzugefügt".
  createdAt: string;
  // Last change by the user on this device (ISO; '' = unknown, from before this
  // field). Lets a sync keep the newer of two edited copies of a plant.
  updatedAt: string;
  // Provenance: source per field (optional, not all plants have this)
  _sources?: Partial<Record<keyof PlantData, DataSource>>;
}

export function createEmptyPlant(): PlantData {
  return {
    id: newId(),
    latinName: '',
    commonName: '',
    commonNameEn: '',
    varietyName: '',
    notes: '',
    groups: [],
    heightM: null,
    widthM: null,
    eatableScore: 0,
    medsScore: 0,
    materialScore: 0,
    eatable: false,
    culinaric: false,
    meds: false,
    material: false,
    fodder: false,
    fuel: false,
    wood: false,
    fiber: false,
    nitrogenFix: false,
    mineralFix: false,
    groundCover: false,
    insects: false,
    pest: false,
    animalProtection: false,
    windBreaking: false,
    windBreakingOnSea: false,
    sunFull: false,
    sunMid: false,
    sunShadow: false,
    waterDry: false,
    waterMid: false,
    waterWet: false,
    phVeryAcid: false,
    phAcid: false,
    phNeutral: false,
    phAlkaline: false,
    phVeryAlkaline: false,
    soilLight: false,
    soilMedium: false,
    soilHeavy: false,
    soilWellDrained: false,
    soilPoor: false,
    growSpeedLow: false,
    growSpeedMid: false,
    growSpeedHigh: false,
    habit: '',
    climateZone: '',
    fruitMonths: Array(12).fill(false),
    flowerMonths: Array(12).fill(false),
    imageUrl: '',
    imageCredit: '',
    printCount: 1,
    createdAt: new Date().toISOString(),
    updatedAt: '',
  };
}
