import { addEs, type Dict } from './core';
import { es as esTexts } from './es/impressum';

export const impressumDict: Dict = {
  imTitle: { de: 'Impressum', en: 'Legal Notice' },
  imTmgNote: { de: 'Angaben gemäß § 5 DDG', en: 'Information pursuant to Sec. 5 DDG (German Digital Services Act)' },

  imProviderTitle: { de: 'Anbieter', en: 'Provider' },
  imPlaceholderName: { de: 'Andreas Linder', en: 'Andreas Linder' },
  imPlaceholderStreet: { de: 'Achterschlag 83', en: 'Achterschlag 83' },
  imPlaceholderCity: { de: '21039 Hamburg', en: '21039 Hamburg' },
  imPlaceholderCountry: { de: 'Deutschland', en: 'Germany' },
  imName2: { de: 'Jörn Müller', en: 'Jörn Müller' },
  imStreet2: { de: 'Talstraße 91', en: 'Talstraße 91' },
  imCity2: { de: '69198 Schriesheim', en: '69198 Schriesheim' },
  imContactTitle: { de: 'Kontakt', en: 'Contact' },
  imEmailLabel: { de: 'E-Mail:', en: 'Email:' },
  imPlaceholderEmail: { de: 'info@permadesignkit.org', en: 'info@permadesignkit.org' },
  imPhoneLabel: { de: 'Telefon:', en: 'Phone:' },
  imPlaceholderPhone: { de: '+49 174 7696748', en: '+49 174 7696748' },

  imContentResponsibleTitle: { de: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV', en: 'Responsible for content pursuant to Sec. 18 (2) MStV (German Interstate Media Treaty)' },
  imContentResponsibleBody: { de: 'Andreas Linder und Jörn Müller, Anschriften wie oben', en: 'Andreas Linder and Jörn Müller, addresses as above' },

  imLiabilityContentTitle: { de: 'Haftung für Inhalte', en: 'Liability for Content' },
  imLiabilityContentBody: {
    de: 'Die Inhalte dieser Seite wurden mit größtmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann jedoch keine Gewähr übernommen werden. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.',
    en: 'The content of this site has been created with the greatest possible care. However, we cannot guarantee the accuracy, completeness, or timeliness of the content. As a service provider, we are responsible for our own content on these pages in accordance with Sec. 7 (1) DDG (German Digital Services Act). However, pursuant to Sec. 8 to 10 DDG, we as a service provider are not obligated to monitor transmitted or stored third-party information, or to investigate circumstances that indicate unlawful activity.',
  },

  imLiabilityLinksTitle: { de: 'Haftung für Links', en: 'Liability for Links' },
  imLiabilityLinksBody: {
    de: 'Die Anwendung verlinkt auf externe Quellen (u.a. Wikidata, PFAF, Wikimedia Commons). Auf den Inhalt dieser externen Seiten haben wir keinen Einfluss. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.',
    en: 'The application links to external sources (including Wikidata, PFAF, Wikimedia Commons). We have no influence on the content of these external sites. The respective provider or operator of the linked sites is always responsible for their content.',
  },

  imCopyrightTitle: { de: 'Urheberrecht', en: 'Copyright' },
  imCopyrightBody1: { de: 'Der Quellcode dieser Anwendung steht unter der im', en: 'The source code of this application is available under the license specified in the' },
  imCopyrightLink: { de: 'GitHub-Repository', en: 'GitHub repository' },
  imCopyrightBody2: {
    de: ' angegebenen Lizenz (FSL-1.1-MIT, Fair Source). Pflanzendaten stammen aus den jeweils genannten Quellen unter deren Lizenzbedingungen (Wikidata: CC0, Wikimedia Commons: jeweilige Bildlizenz; Daten: PFAF.org) sowie aus der Artentabelle in Dave Jacke & Eric Toensmeier, „Edible Forest Gardens", Bd. 2 (Chelsea Green 2005), aufbereitet von Lally Luck Farm.',
    en: ' (FSL-1.1-MIT, fair source). Plant data comes from the respectively named sources under their license terms (Wikidata: CC0, Wikimedia Commons: respective image license; data: PFAF.org) and from the species table in Dave Jacke & Eric Toensmeier, "Edible Forest Gardens", vol. 2 (Chelsea Green 2005), compiled by Lally Luck Farm.',
  },
  imCreditsBy: { de: 'Entwickelt von', en: 'Developed by' },
  imCreditsAnd: { de: 'und', en: 'and' },
  imCreditsOrigin: { de: 'Hervorgegangen aus', en: 'Based on' },
  imCreditsFrom: { de: 'von', en: 'by' },
  imMapData: {
    de: 'Kartenhintergrund im Plan: © OpenStreetMap-Mitwirkende (ODbL), Adresssuche über Nominatim. Satellitenebene: Sentinel-2 cloudless – s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016), CC BY 4.0. Höhendaten: Terrain Tiles (Mapzen/Tilezen, bereitgestellt über AWS Open Data) aus u. a. SRTM (SRTM data courtesy of the U.S. Geological Survey), EU-DEM (Produced using Copernicus data and information funded by the European Union - EU-DEM layers) und nationalen Geländemodellen. Luftbilder: Bayerische Vermessungsverwaltung (CC BY 4.0), LGL-BW, GeoBasis-DE/LGB und Geoportal Berlin, LVermGeoRP, LVermGeo ST, LVGL Saarland, GeoSN (je dl-de/by-2-0), Geobasis NRW (dl-de/zero-2-0), HVBG, LGLN, GeoBasis-DE/M-V, GeoBasis-DE/LVermGeo SH, GDI-Th, Landesamt GeoInformation Bremen (je CC BY 4.0 bzw. frei), LGV Hamburg (dl-de/by-2-0), basemap.at (CC BY 4.0), swisstopo, Kadaster/Beeldmateriaal.nl (PDOK, CC BY 4.0) — der jeweilige Quellenvermerk steht in der Karte. Geländemodelle (1 m): Geobasis NRW (dl-de/zero-2-0), GeoBasis-DE/LGB (dl-de/by-2-0), LGL-BW (dl-de/by-2-0), HVBG (dl-de/zero-2-0), LGLN (CC BY 4.0), AHN/Rijkswaterstaat (PDOK, CC0), GeoBasis-DE/LVermGeo ST (dl-de/by-2-0), GeoBasis-DE/M-V (CC BY 4.0), jeweils bearbeitet. Weitere Satellitenbilder: © Mapbox, © Maxar. Klima: Open-Meteo.com (CC BY 4.0), Generated using Copernicus Climate Change Service information. Boden: SoilGrids (ISRIC, CC BY 4.0); Datenquelle: BÜK200, (c) BGR, Hannover, 2018. Baumarten der Waldränder: Thünen-Institut, Blickensdörfer et al. 2022 (doi:10.3220/DATA20221214084846, CC BY 4.0). Lizenztexte: govdata.de/dl-de/by-2-0, govdata.de/dl-de/zero-2-0, creativecommons.org/licenses/by/4.0, openstreetmap.org/copyright.',
    en: 'Plan map background: © OpenStreetMap contributors (ODbL), address search via Nominatim. Satellite layer: Sentinel-2 cloudless – s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016), CC BY 4.0. Elevation: Terrain Tiles (Mapzen/Tilezen, provided via AWS Open Data) from SRTM (SRTM data courtesy of the U.S. Geological Survey), EU-DEM (Produced using Copernicus data and information funded by the European Union - EU-DEM layers) and national terrain models, among others. Aerial photos: Bayerische Vermessungsverwaltung (CC BY 4.0), LGL-BW, GeoBasis-DE/LGB and Geoportal Berlin, LVermGeoRP, LVermGeo ST, LVGL Saarland, GeoSN (each dl-de/by-2-0), Geobasis NRW (dl-de/zero-2-0), HVBG, LGLN, GeoBasis-DE/M-V, GeoBasis-DE/LVermGeo SH, GDI-Th, Landesamt GeoInformation Bremen (each CC BY 4.0 or free), LGV Hamburg (dl-de/by-2-0), basemap.at (CC BY 4.0), swisstopo, Kadaster/Beeldmateriaal.nl (PDOK, CC BY 4.0) — the respective credit is shown on the map. Terrain models (1 m): Geobasis NRW (dl-de/zero-2-0), GeoBasis-DE/LGB (dl-de/by-2-0), LGL-BW (dl-de/by-2-0), HVBG (dl-de/zero-2-0), LGLN (CC BY 4.0), AHN/Rijkswaterstaat (PDOK, CC0), GeoBasis-DE/LVermGeo ST (dl-de/by-2-0), GeoBasis-DE/M-V (CC BY 4.0), each modified. Further satellite images: © Mapbox, © Maxar. Climate: Open-Meteo.com (CC BY 4.0), Generated using Copernicus Climate Change Service information. Soil: SoilGrids (ISRIC, CC BY 4.0); data source: BÜK200, (c) BGR, Hannover, 2018. Tree species of the forest edges: Thünen Institute, Blickensdörfer et al. 2022 (doi:10.3220/DATA20221214084846, CC BY 4.0). Licence texts: govdata.de/dl-de/by-2-0, govdata.de/dl-de/zero-2-0, creativecommons.org/licenses/by/4.0, openstreetmap.org/copyright.',
  },
};

addEs(impressumDict, esTexts);
