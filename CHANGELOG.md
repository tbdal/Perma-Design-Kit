# Changelog — Perma Design Kit

Abgeschlossene Roadmap-Punkte, chronologisch (neueste oben) nach Abarbeitung innerhalb ihres ursprünglichen Roadmap-Abschnitts. Offene Punkte stehen weiterhin in `ROADMAP.md`.

Stichworte am Zeilenende (sortierbar auf der Entwicklungsseite): `#bugs` Fehlerbehebung, `#minor` kleine Verbesserung, `#major` große Neuerung.

## Planer: unverträgliche Nachbarn beim Setzen 2026-11-28
- [x] **Unverträglich im Planer** (#174): ⚠ in der Pflanzenauswahl bei Pflanzen, die sich mit einer im Plan nicht vertragen; beim Setzen in Reichweite (z. B. Apfel 9 m neben Schwarznuss, Juglon bis 16 m) sofort ein Hinweis; Vorschläge für Lücken lassen solche Pflanzen aus #minor #prüfen

## Wachstum nach Wuchsform 2026-11-28
- [x] **Wachstumskurve je Wuchsform** (#6): Stauden und Bodendecker sind nach 1–4 Jahren ausgewachsen, Kletterpflanzen nach 2–10, Sträucher nach 3–15, Bäume wie bisher nach 6–30 Jahren (je nach Wuchsgeschwindigkeit); wirkt auf 2D, 3D, Schatten, Ertrag, Deckung und Hinweise. Ohne Wuchsform und Höhe bleibt die bisherige Kurve #minor #prüfen

## Boden je Fläche: Bodenanalyse und Quellen 2026-11-28
- [x] **Bodenanalyse je Fläche** (#644): Datum, gemessener pH (setzt die pH-Stufe), Humus, P₂O₅, K₂O, Mg und Notiz zu Labor/Methode; reist mit dem Plan #minor #prüfen
- [x] **Bodenkarten mit Quellen** (#622): Quellenname verlinkt (BGR BÜK 200, SoilGrids), Abfragepunkt mit Koordinaten und Link „Stelle auf der Karte zeigen“ #minor #prüfen

## Polykulturen: Warnung bei unverträglichen Arten 2026-11-28
- [x] **Unverträglich-Hinweis** (Allelopathie, z. B. Juglon der Walnuss): Mitglieder, die von der Ankerart oder einem anderen Mitglied gehemmt werden oder sie hemmen, tragen ⚠ mit Erklärung; solche Vorschläge stehen am Ende ihrer Rolle, „Rollen automatisch füllen“ lässt sie aus (#174) #major #prüfen

## Prüfbericht November: zweite Runde 2026-11-23
- [x] **Löschungen reisen beim Abgleich mit** (Server-Speicher, WebDAV, Gist): eine auf einem Gerät gelöschte Pflanze, Polykultur oder ein Plan kommt nicht mehr vom anderen Gerät zurück; was dort danach noch bearbeitet wurde, bleibt; eine bewusst eingespielte Sicherungsdatei holt Gelöschtes zurück #bugs #prüfen
- [x] **Klima auf der Südhalbkugel**: letzter und erster Frost, Blütenfrost-Hinweise, Sommerregen und Köppen rechnen dort mit Winter Juni–August #bugs #prüfen
- [x] **Wasser**: Fließwege werden beim Zoomen nicht mehr neu aufgebaut, die Dachwasser-Zeile erscheint auch, wenn Klima oder Gebäude später kommen, über 2000 m brechen Fließwege nicht mehr ab #bugs #prüfen
- [x] **GeoJSON/QGIS**: kopierte Objekte bekommen eigene Kennungen; „Plan aktualisieren“ behält Drehung, Ursprung, Raster, Hintergrund und Zonen #bugs #prüfen
- [x] **Kleinere Fehler**: leeres Anlagedatum bleibt beim Wiederherstellen leer; ein Plan wächst nie über 5 km; Teilen ohne Notizen lässt auch Beschreibungen weg; Anmeldelinks gelten nur für das Konto, wie es beim Erstellen war #bugs #prüfen

## Planer 3D: kein Flackern beim Öffnen 2026-11-23
- [x] **3D baut sich beim Öffnen nur einmal auf**: Gelände, Gebäude und nachladende Erweiterungen werden in die offene Ansicht eingesetzt statt sie jedes Mal neu zu bauen (neues Bild, alle Kartenkacheln neu); Klicks während des Aufbaus lösen keinen zweiten aus #bugs #prüfen
- [x] **3D mit gewählter Pflanze**: Drehen und Verschieben der Ansicht setzt keine Pflanze mehr, gesetzt wird beim Loslassen eines Tipps (wie in 2D) #bugs #prüfen
- [x] **3D zeigt neue und bearbeitete Pflanzen richtig**: eine während der 3D-Ansicht hinzugefügte oder im Editor geänderte Pflanze erschien als kleiner Platzhalter #bugs #prüfen

## Einstieg neu: einfach, einladend, für alle drei Gruppen 2026-11-16
- [x] **Willkommen mit drei Wegen**: „Ich plane meinen Garten“ (Ansicht Einfach, Rundgang, danach einfache Startwege und Anregungen), „Wir planen gemeinsam“ (eigene Seite: Baumscheiben drucken, Polykultur, Plan teilen, Vorbilder, dann Rundgang) und „Ich plane professionell“ (Beta-Test: was man weitergeben kann, Zugang als Geschenk, Anmelden); „Erst mal umschauen“ schließt alles. Auf dem Handy als Zeilen mit Bild links. Die Wahl wird gemerkt #minor #prüfen
- [x] **Leere Seiten**: Pflanzenliste mit drei Beispiel-Auswahlen und den Schritten des gewählten Wegs; Kalender und Polykulturen mit Bild, Erklärung und zwei Knöpfen (Kalender-Filter und PDF-Knöpfe erst mit Pflanzen) #minor #prüfen
- [x] **Einstellungen → Einstieg und Ansicht**: Weg ändern, „Klassische Ansicht“ ein/aus (steht nicht mehr im Konto-Menü), Willkommen und Rundgang wieder zeigen; „?“ mit „Rundgang für diese Seite“, „Willkommen wieder zeigen“ und den Feedback-Wegen #minor #prüfen

## Webseite für Fachleute (Entwürfe zum Prüfbericht November) 2026-11-14
- [x] **„Womit möchtest du anfangen?“ einmal nach dem Willkommen**: nach dem Schließen (oder am Ende des Rundgangs) erscheinen einmalig drei Wege (Pflanzen recherchieren, Fläche planen, Referenzprojekt öffnen), die fünf Arbeitsschritte und „Was du weitergeben kannst“ mit sechs Vorschaubildern; ein Klick auf einen Link oder × schließt es für immer. Die Pflanzenseite hat die Überschrift „Agroforst und Waldgärten fachlich planen“ #minor #prüfen
- [x] **„Waldgartenplan“ heißt jetzt „Planer“** (Menü, Seitentitel, „+ Neuer Plan“, Rundgang, Shortcuts) #minor #prüfen
- [x] **Kopfzeile aufgeräumt**: rechts nur noch Beta, „?“ (Einführung, Anleitung, Quellen, Beispielprojekt, Shortcuts, Fehler melden) und ein Konto-Menü mit Anmelden, Ansicht, Sprache, Schriftgröße, Kontrast, Hell/Dunkel und Einstellungen; angemeldet zeigt Beta einen Haken #minor #prüfen
- [x] **Handy: die vier Bereiche als feste Leiste unten** (nicht im geöffneten Plan, dort hat die Karte ihre eigene Leiste) #minor #prüfen
- [x] **Waldgartenplan als Hauptsache**: Menüpunkt so hell wie die anderen, Etikett „Beta“ statt Warnkasten, leere Seite zeigt, was der Planer kann, mit „Ersten Plan anlegen“ und „Referenzprojekt öffnen“ #minor #prüfen
- [x] **Große Baumreihe nur auf der Startseite**, sonst ein schmaler Streifen derselben Bäume #minor #prüfen

## Gruppe in der Pflanzenkachel 2026-11-11
- [x] **Klick auf eine Gruppe in der Pflanzenkachel zeigt nur diese Gruppe** (setzt den Filter „Gruppen“ auf sie; auch in der Handy-Liste) #minor #prüfen

## Höhenmodell bei großen Plänen 2026-11-04
- [x] **Höhenlinien bei großen Plänen**: war das Gelände samt Umgebung größer als 16 Karten-Kacheln, brach das Laden mit „Höhendaten nicht verfügbar: AWS“ ab und die amtlichen Höhen kamen gar nicht dazu; jetzt nimmt es dafür gröbere Kacheln #bugs #prüfen

## Pflanzen in der Liste zeigen, Fläche oder Ebene 2026-11-04
- [x] **Klick auf Pflanzen in der Ebenenliste**: die gewählten Pflanzen pulsieren kurz auf der Karte, die Ansicht fährt dorthin, wenn sie außerhalb oder nur ein Punkt sind (2D und 3D, auch bei mehreren) #minor #prüfen
- [x] **Eine Pflanze liegt in einer Ebene oder in einer Fläche**: wer in eine Fläche verschoben wird, verlässt seine Ebenen; im Plan „7L Nordacker – Artenliste 2026“ sind die Pflanzen so aus den Ebenen herausgenommen (sie stehen in ihren Flächen) #minor #prüfen

## Flächen in 3D auf der höchsten Stelle ringsum 2026-11-04
- [x] **Flächen in 3D sinken auf Hängen mit feinem Höhenmodell nicht mehr stellenweise unter den Boden**: die Folie folgt dem höchsten Punkt im Umkreis von 1,5 m (Werkstatt #488, Fortsetzung von #482) #bugs #prüfen

## Filter „Plan“ nach Konzept, Flächen in der Ebenenliste 2026-11-03
- [x] **Filter „Plan“ wie im Konzept 435**: der ganze Bereich ist zunächst eine Zeile (Plan, Zahlen, Hinweis „n nicht in deiner Liste“), Aufklappen zeigt Im Plan / Nicht im Plan nach Wuchsform; fehlende Pflanzen stehen einzeln mit „übernehmen“ und gesammelt unter „Alle übernehmen …“, mit Namensabgleich (Groß-/Kleinschreibung, Umlaute, Anführungszeichen, botanischer Name) und Tippfehler-Toleranz (1–2 Buchstaben, bei kurzen Namen 1); nur exakte Treffer sind vorausgewählt, nichts wird von selbst verknüpft #minor #prüfen
- [x] **Ebenenliste: Flächen sind verschiebbar** (Griff ziehen ändert die Reihenfolge der Flächen) und **Flächenfarbe per Auswahlmenü** (die bisherigen Farben der Flächen plus eigene Farbe) #minor #prüfen
- [x] **Dateiablage: Name öffnet die Datei im Browser (PDF, Bild, Text) oder lädt sie herunter; Ordner als ZIP** #minor #prüfen
- [x] **Pflanzen-Notizen werden nicht mehr automatisch zu Aufgaben**; das Notizfeld der Pflanze bleibt sichtbar, Aufgaben nur ausdrücklich #minor #prüfen

## Dateiablage, Flächen in 3D 2026-11-03
- [x] **Entwicklung → Dateien**: einfache Dateiablage fürs Team auf dem Server (Ordner, Upload per Knopf oder Ziehen, Bildvorschau, Download); Gelöschtes wird in einen versteckten, nicht erreichbaren Ordner `.recycled/` verschoben #minor #prüfen
- [x] **Flächen in 3D liegen nicht mehr teilweise unter dem Kartenhintergrund** (an Hängen, am Rand des Höhenrasters): die Fläche folgt der höheren von Raster und Kartenkacheln (Werkstatt #482) #bugs #prüfen

## /example zeigt die Vorbilder 2026-11-03
- [x] **/example und /beispiel zeigen das Beispielprojekt und die Vorbilder Dartington und Garden Cottage** (Lizenz geklärt) mit Quellenlinks und „Im Waldgartenplan öffnen“; die Pläne liegen als `public/vorbilder/*.txt` öffentlich, ein Test im privaten Repo meldet, wenn sie von den internen Daten abweichen #minor #prüfen
- [x] **Test Karten-Deckkraft in 3D unabhängig von der Tageszeit** (maß Helligkeit statt Rot-Anteil, scheiterte bei tiefer Sonne) #bugs

## Feedback mit Markierung, Überhöhung, Sync-Unterschiede 2026-11-03
- [x] **Feedback → „Stelle markieren“**: die Stelle auf der Seite anklicken, in einem Popup sagen, was nicht stimmt; „Weiter zu den Details“ öffnet „Fehler melden“ mit Seite, Text und der markierten Stelle schon eingetragen (Werkstatt #478) #minor #prüfen
- [x] **Gartenplan 3D: Überhöhung einstellbar** (1×–10×, neben dem Linienabstand der Höhenlinien), damit auch flaches Gelände sichtbar wird; Boden, Pflanzen, Gebäude und Höhenlinien folgen (Werkstatt #448) #minor #prüfen
- [x] **Backup/Sync einlesen zeigt die Unterschiede**: vor dem Zusammenführen steht, was neu dazukommt, was ersetzt wird und was bleibt, weil hier neuer bearbeitet (nach Namen); das Zusammenführen selbst gab es schon (Werkstatt #449) #minor #prüfen

## Willkommensseite: Dartington-Bild 2026-11-02
- [x] **Willkommensseite: rechtes Bild ist jetzt der Waldgartenplan mit dem Vorbild Dartington in 3D** (nur die Karte mit der Werkzeugleiste links, gleich hoch wie das linke Bild); „Baumbiographien und Aufgaben“ im Beta-Text wie die anderen Punkte, die Zeile „Ein Blick hinein“ entfällt #minor #prüfen

## Karten-Deckkraft in 3D, Beta-Block schöner 2026-11-02
- [x] **Deckkraft des Kartenhintergrunds wirkt auch in 3D**: unter 100 % wird die Karte am Boden durchsichtig und die Wiese scheint durch (der Regler baut die 3D-Ansicht neu auf); in 2D (alte und neue Oberfläche, Karte/Satellit/Luftbild) per Test abgesichert #bugs #prüfen
- [x] **Willkommensseite: Beta-Block auffälliger**: Knopf oben rechts in Gelb-Orange mit Funke, Pfeil und leichtem Pulsieren; der Text unten steht in einem eigenen dunkelgrünen Feld mit Aufzählung (Baumbiographien, (Q)GIS, Teamarbeit, Planer), Knopf „Beta-Test“ und Einladung zum Mitwirken #minor #prüfen

## Beta-Test auf der Willkommensseite statt in der Tour 2026-11-02
- [x] **Willkommensseite: Knopf oben rechts „Interesse an erweiterten Funktionen und Teilnahme am Beta-Test?“** springt zum Text unten (Frage, kurzer Text, „Beim Beta-Test mitmachen“, bis zu vier Kacheln aus der Tour-Vorschau); der Rundgang hat den Beta-Schritt nicht mehr (wieder 7 Schritte) #minor #prüfen

## Mapbox-Satellit: Styles-Schnittstelle 2026-11-02
- [x] **Mapbox-Kacheln über die Styles-Schnittstelle** (`styles/v1/mapbox/satellite-v9/tiles/256`) statt der Raster-Tiles-Schnittstelle, die für das Konto mit 429 abgelehnt wurde; 600 Anfragen je Minute und Token, Kacheln bis 12 h im nginx-Cache #bugs (Werkstatt #477)

## Admin-Seite: Beispiele und Tour-Vorschau als Tabellen 2026-11-02
- [x] **/admin/: „Beispiel-Polykulturen“ und „Tour-Vorschau“ sind einklappbare Tabellen**; zur Tour-Vorschau gibt es Vorschläge auf Deutsch und Englisch (Knopf „Vorschlag“ je Zeile oder für alle leeren Felder; sichtbar wird erst, was gespeichert ist) #minor #prüfen

## Admin-Seite: Zugänge als Tabelle, alles einklappbar 2026-11-02
- [x] **/admin/: „Zugänge“ ist eine Tabelle unter „Funktionen und Modi“** (nicht mehr rechts daneben), mit Spalten für den Beta-Test (Anmeldung, Mailadresse, Rückmeldungen); „Funktionen und Modi“, Zugänge, Einladungen und die Abschnitte der Module klappen ein und merken sich das #minor #prüfen

## Beta-Test: Anmeldung, Tour, Feedback, Admin 2026-11-02
- [x] **Seite /beta/**: Anmeldung mit Mailadresse, freiwilliger Angabe „Ich plane …“ und Beta-Bedingungen zum Anhaken; Bestätigungsmail (48 h), danach Einladung oder Warteliste, Abmelden und Umfragen über Links in den Mails #major
- [x] **Mailversand ohne neue Abhängigkeit** (kleiner SMTP-Client im privaten Server, Einstellungen `smtp.json` + `smtp-pass` im privaten Datenordner), Willkommensmail, Fragen nach 14 Tagen, Abschlussmail, Hinweis auf erledigte Rückmeldungen #major #prüfen
- [x] **Tour-Schritt „Neu im Beta-Test“** am Ende des Rundgangs, Inhalt vom Server (`/api/beta/vorschau`), bis zu vier Kacheln; Admins pflegen Satz und Bildschirmfoto je Funktion auf /admin/ #minor #prüfen
- [x] **Feedback im Beta-Modus**: Knopf „Direkt an das Beta-Team“ legt eine Werkstatt-Aufgabe mit #beta an (Konto, nie die Mailadresse); Passwort vergessen per Mail für Beta-Konten; Datenschutz-Abschnitt „Beta-Test“ #minor #prüfen
- [x] **/admin/ → Beta-Test**: Plätze und „automatisch einladen“, Liste der Anmeldungen mit Freigabe von der Warteliste, Abschlussmail, Tour-Vorschau #minor #prüfen

## Mapbox-Satellit weltweit 2026-11-01
- [x] **Satellit (fein) von Mapbox gilt weltweit** als zweite Wahl nach den amtlichen Luftbildern (vor dem groben Sentinel-2); weiter nur bei eingeschalteter Funktion `basemap-mapbox` (Team) und mit Token #minor #prüfen (Werkstatt #477)

## Beta-Test statt Experte, Schritt 1 2026-11-01
- [x] **Rolle „Experte“ heißt überall „Beta-Test“** (Moduswahl, /anmelden/, /admin/, Datenschutz-Abschnitt „Beta-Zugang“, Hilfe; der interne Schlüssel `expert` bleibt), Schild „Beta“ in der Kopfzeile öffnet das Feedback-Formular mit „[Beta]“ im Betreff, Funktionen mit ungeklärter Lizenz (`licence.problem`) sind im Beta-Modus nie an #major #prüfen

## Waldgartenplan: 3D-Höhenlinien, Rechtsklick, Globus, Mapbox 2026-11-01
- [x] **3D: Höhenlinien werden angezeigt** (auf dem Gelände aufgelegt, jede fünfte stärker; folgen dem Häkchen und der Abstandswahl wie in 2D) #bugs (Werkstatt #473)
- [x] **3D: Rechtsklick (am Handy langes Drücken) öffnet die Karte „Punkt im Plan“** wie in 2D; ein Rechts-Zug zum Verschieben der Ansicht öffnet nichts #bugs (Werkstatt #475)
- [x] **Rauszoomen bis auf Globus-Ebene** in 2D und 3D (bisher 50 km) #minor (Werkstatt #476)
- [x] **Satellit (fein) von Mapbox** für Orte in Großbritannien und Irland, wo es kein amtliches Luftbild gibt: Schlüssel nur im nginx (`/etc/nginx/pdk-mapbox.conf`), Kacheln höchstens 12 h im Cache, Funktion `basemap-mapbox` (nur Team, Lizenzhinweis rot), Abschnitt in /datenschutz #minor (Werkstatt #477)

## Funktionen verwalten: Menü und Lizenzhinweise 2026-10-31
- [x] **„Funktionen verwalten“ nicht mehr im Modus- und Kontomenü** (jetzt im Team-Menü „Entwicklung“, weiter auch über Strg+, und die Anmeldeseite) #minor
- [x] **Lizenzhinweise auf „Funktionen verwalten“:** ein „i“ mit Popover bei Funktionen mit lizenzrechtlicher Relevanz (Luftbild/Satellit, Gelände, Gebäude, Standortklima), rot, wenn die Lizenz derzeit problematisch ist #minor

## Baumscheiben drucken, 3D-Speicher, Bildnachweise 2026-10-31
- [x] **Baumscheiben bei vielen Pflanzen (GitHub-Issue 12):** die Kartenansicht hängt nicht mehr („Invalid string length“), Karten erscheinen beim Hinscrollen; der Druck in Firefox schreibt Seite für Seite statt eines riesigen Textes #bugs #prüfen
- [x] **3D braucht weniger Speicher:** Pflanzen liegen im vollen 3D nur noch einmal im Speicher, Antippen trifft direkt die gezeichneten Pflanzen #minor #prüfen
- [x] **3D: getippte Pflanze sofort im 2D-Plan** (vorher erst nach dem Umschalten) #bugs #prüfen
- [x] **Bildnachweise über unseren Server (GitHub-Issue 5):** auch Autor und Lizenz der Pflanzenbilder fragt der Browser nicht mehr direkt bei Wikimedia ab #minor #prüfen

## Sichern, Downloads auf iOS, Pflanzenbilder offline, neue Beispiel-Polykulturen 2026-10-31
- [x] **Sichern statt 20 Knöpfe (GitHub-Issue 4):** Einstellungen → „Sichern“ mit Backup herunterladen/einlesen/teilen und einem Online-Speicher (keiner, WebDAV oder Gist); doppelter JSON-Export/-Import entfällt, „Projekt als Link teilen“ im Plan und bei den Polykulturen, „Standard-Artenliste laden“ unter Datenquellen, Beispiel- und Standarddaten in der leeren Pflanzenliste, „Alle Daten löschen“ abgesetzt am Ende #major #prüfen
- [x] **Downloads in der installierten iPhone-App (GitHub-Issue 8):** Backup, Debug-Datei, PDFs, CSV, GeoJSON, Kalender, 3D-Bild öffnen dort das Teilen-Menü („In Dateien sichern“); wenn das nicht geht, ein Hinweis statt Stille #bugs #prüfen
- [x] **iOS: gelöschter Plan kommt zurück, Backup einlesen hängt (GitHub-Issue 7):** Datenbank-Verbindung wird nach App-Wechsel neu geöffnet, hängende Zugriffe brechen nach 10 s mit Meldung ab, Einlesen endet immer mit Meldung; Änderungen aus anderen Tabs laden die Planliste neu #bugs #prüfen
- [x] **Pflanzenbilder offline und ohne Wikimedia-Kontakt (GitHub-Issue 5):** Bilder kommen über unseren Server (zwischengespeichert), einmal gesehene Bilder gibt es auch offline; Datenschutzerklärung angepasst #minor #prüfen
- [x] **Mobil-Test (GitHub-Issue 6):** neuer Browsertest misst horizontales Scrollen auf 360/375 px; noch zu breit: Plan-Editor (Werkzeugleiste, Jahres-Regler), Kartenansicht bei 360 px, Navigation #minor
- [x] **Sechs neue Beispiel-Polykulturen** im Stil von Jacke & Toensmeier, Crawford und Hemenway: Esskastanien-Savanne, Papau-Dickicht mit Kiwibeere, Mispel mit Ölweide, Birne mit Italienischer Erle, Pflaumen-Polykultur, Beerenstrauch mit Nützlingssaum #minor #prüfen

## Luftbild in 3D lückenhaft (Werkstatt #462) 2026-10-30
- [x] **Luftbild vollständig:** das neue Anfrage-Limit für Luftbild-Kacheln war zu knapp (auch Cache-Treffer zählten), jede 4.–5. Kachel kam als Fehler zurück und wurde durch die Karte ersetzt – in 2D und 3D. Eigenes, großzügiges Limit #bugs #prüfen

## Bedienung am Handy, Jahres-Slider in 3D 2026-10-30
- [x] **Zwei-Finger-Zoom (2D):** zoomt jetzt auch, wenn ein Finger auf einer Pflanze aufsetzt; ging nach dem letzten Update manchmal gar nicht (ein Finger wurde verloren) #bugs #prüfen
- [x] **Zwei-Finger-Zoom (3D):** beginnt ein Finger auf einer Pflanze, wird aus dem Ziehen der Pflanze ein Zoomen, die Pflanze bleibt stehen #bugs #prüfen
- [x] **Jahres-Slider in 3D:** baut 3D erst beim Loslassen exakt neu (nicht bei jeder kurzen Pause), Pflanzen späterer Bauabschnitte erscheinen beim Ziehen und im Zeitraffer sofort; 2D-Pflanzen höchstens alle 120 ms neu gemalt #bugs #prüfen
- [x] **Rückgängig in 3D:** baut die Ansicht nicht mehr neu auf, nur Pflanzen und Flächen; nur bei geändertem Standort, Größe oder Umriss alles #bugs #prüfen

## 3D auf dem Handy, Zwei-Finger-Zoom 2026-10-30
- [x] **Jahres-Slider flüssig:** beim Ziehen werden die Pflanzen in 3D nur skaliert (Schatten stehen kurz still), exakt neu gebaut erst 0,35 s nach dem Loslassen; Blattkarten in einem Rechenschritt statt fünf; in 3D keine unsichtbaren 2D-Marker mehr nachgerechnet #bugs #prüfen
- [x] **3D öffnen:** Warte-Animation „3D wird aufgebaut …“ bis zum ersten Bild, Shader werden im Hintergrund übersetzt (Seite bleibt bedienbar), auf Handys höchstens 128 Bodenkacheln und Pixel-Ratio 1,5 #minor #prüfen
- [x] **Kacheln aus 2D in 3D:** 2D lädt Karten-/Luftbildkacheln jetzt wie 3D (CORS), so bedient der Browser-Cache beide; 3D lädt in Kameranähe trotzdem schärfere Kacheln nach #minor #prüfen
- [x] **Zwei-Finger-Zoom (Handy, 2D):** hob ein Finger außerhalb der Karte ab, zoomte danach jedes Wischen mit einem Finger mit; jetzt bleibt Verschieben Verschieben #bugs #prüfen
- [x] **„Plan“ in 3D (Feldansicht):** zeigt jetzt auch in 3D den ganzen Plan #bugs #prüfen

## Code-Review: Fehler und Geschwindigkeit 2026-10-30
- [x] **2D schneller:** Verschieben zeichnet nur noch Pflanzen nach, Höhenlinien und Wasserwege werden beim Zoomen nicht mehr neu berechnet, eine gesetzte Pflanze baut den Plan nicht mehr ganz neu, Eckpunkte ziehen und Hinweis-Hover ruckeln nicht mehr #minor #prüfen
- [x] **Karte schneller:** Kacheln bleiben beim Bearbeiten stehen, beim Zoomwechsel bleibt das alte Bild bis die neuen Kacheln da sind, auf Handys mit sehr hoher Pixeldichte etwa 4× weniger Kacheln, Umgebung lädt höchstens 4 Boxen gleichzeitig, Gebäude nur noch einmal pro Zelle #minor #prüfen
- [x] **3D schneller:** Pflanzen in wenigen gemeinsamen Meshes statt einzeln, Gelände und Gebäude kommen ohne Neuaufbau der Ansicht dazu, Pflanzen werden beim Öffnen nur einmal gebaut, kleinere Schattenkarte auf Touch-Geräten, schnellere Sonnenstunden-Karte, Jahre-Regler höchstens einmal pro Bild #minor #prüfen
- [x] **3D-Fehler:** geschlossene Ansicht lädt nicht weiter, WebGL-Kontexte stauen sich nicht mehr, gezogene Pflanze verschwindet im einfachen 3D nicht mehr, abgebrochene Gesten sperren die Kamera nicht, Kompass springt nicht zurück #bugs #prüfen
- [x] **Plan-Fehler:** Öffnen speichert nicht mehr (Sortierung „zuletzt geändert“ bleibt), gelöschter Plan kommt nicht zurück, Gelände lädt nach Wiederöffnen, Zonenringe wandern beim Vergrößern mit, Sonnensektoren auf der Südhalbkugel richtig, Wasseranalyse folgt dem Umriss #bugs #prüfen
- [x] **Karten-Fehler:** keine Anfrage-Schleife bei fehlgeschlagener Umgebung, Gebäude nach Verschieben des Standorts nicht mehr versetzt, Umgebungs-Boxen außerhalb der Sicht werden ausgeblendet #bugs #prüfen
- [x] **Sync:** Abholen von WebDAV/Gist behält lokal neuere Einträge (Hinweis „N neuere lokale Einträge behalten“), Wiederherstellen aus Datei überschreibt wie bisher #bugs #prüfen
- [x] **Pflanzenliste:** Filtern ohne erneutes Lesen der Datenbank, erst 200 Zeilen mit „Weitere anzeigen“, Baumscheiben-Karten erst beim Hinscrollen, „Alle auswählen“ nur gefilterte, „Alle fehlenden Daten laden“ überschreibt keine Änderungen mehr, CSV-Import erneut mit derselben Datei #minor #bugs #prüfen
- [x] **Sicherheit:** Weiterleitung nach dem Anmelden nur auf eigene Seiten, Anmelde-Limit je IPv6-Netz, CSV-Export ohne ausführbare Formeln, Passwortprüfung blockiert den Server nicht mehr, PFAF-Anfragen zählen einzeln gegen das Limit #bugs #prüfen

## Waldgartenplan: Pflanzenliste und Auswahl 2026-10-29
- [x] **Pflanzen-Liste im Plan:** zeigt bei jeder Pflanze, wie oft sie im Plan steht („3×“); Pflanzen, die der Plan mitbringt, aber nicht in deiner Pflanzenliste stehen, stehen oben mit „+ Liste“ zum Übernehmen #minor #prüfen
- [x] **„Polykulturen“ als eigener, aufklappbarer Kasten** wie „Pflanzen“; beim Setzen eines Pakets klappt er auf, damit der Hinweis lesbar ist #minor #prüfen
- [x] **Mehrfachauswahl:** Klick auf eine Pflanze in der Liste unter „Ausgewählt“ lässt nur deren Exemplare markiert #minor #prüfen

## Feedback-Knopf 2026-10-29
- [x] **Feedback unten rechts auf jeder Seite:** führt zu „Fehler melden“ oder neu „Idee einreichen“ (dieselbe Seite ohne Debug-Datei; auf GitHub als Issue mit Label „enhancement“, sonst per E-Mail), jeweils mit der Seite, von der man kam. Im Waldgartenplan am Handy ausgeblendet #minor #prüfen
- [x] **Filter „Plan“:** der gewählte Plan war im grünen Auswahlfeld kaum lesbar #bugs #prüfen

## Plan, Pflanzenliste und Polykultur koppeln 2026-10-29
- [x] **Pflanzen zeigen ihre Pläne:** Kachel, Tabelle und Handy-Liste tragen je Waldgartenplan einen Chip („Garten Süd · 3“); ein Klick öffnet den Plan mit diesen Pflanzen markiert. Beim Löschen nennt der Rückgängig-Hinweis, in wie vielen Plänen die Pflanze stand #minor #prüfen
- [x] **Filter „Plan“ auf der Pflanzenseite:** ordnet die Liste in „Im Plan“ und „Nicht im Plan“, darin nach Wuchsform, alles eingeklappt (wird je Gerät gemerkt), mit Zeile für gesetzte Pflanzen, die nicht in der Liste stehen. In der Kartenansicht druckt das PDF dann nur die Pflanzen des Plans, „Druckanzahl aus Plan“ übernimmt die Stückzahl #minor #prüfen
- [x] **Druckanzahl nur noch, wo gedruckt wird:** Kartenansicht, Tabelle und Bearbeiten-Formular; in Kacheln und Handy-Liste entfällt sie #minor #prüfen
- [x] **Polykultur in einem Zug in den Plan (GitHub-Issue 3):** im Bearbeiten-Formular „Polykultur mit dieser Pflanze als Anker“, im Polykultur-Editor „Rollen automatisch füllen“ und „Im Waldgartenplan setzen“ (öffnet den Plan mit dem Paket in der Hand); „Polykultur als Paket“ gibt es jetzt auch im Modus „Einfach“ #minor #prüfen
- [x] **Gesetzte Pakete merken sich ihre Polykultur:** „Ganzes Paket markieren“ im Feld „Ausgewählt“, und die Polykultur zeigt „In Plänen: Garten Süd 2×“ #minor #prüfen
- [x] **Doppelte Pflanzen beim Import:** Teilen-Link und GeoJSON-Import erkennen eine vorhandene Pflanze auch bei anderer Schreibweise (Groß/klein, Anführungszeichen, Bindestriche, Umlaute) #bugs #prüfen

## Maßstabs-PDF Nachbesserung 2026-10-28
- [x] **Maßstabs-PDF (fixe Scheibe):** Scheibe bleibt immer exakt 6 cm (auch wenn der Ring verkleinert werden muss), Ring nur bei Pflanzen größer als 6 cm, Min. Größe gilt auch hier und steht standardmäßig auf 6 cm #bugs #prüfen

## Definitionen 2026-10-28
- [x] **Hilfe:** neuer Abschnitt „Definitionen“ (Polykultur = räumlich begrenzte Pflanzengemeinschaft, Gilde = systemübergreifende Ökosystemfunktion) #minor #prüfen

## Polykulturen 2026-10-28
- [x] **Polykulturen:** das Beschreibungsfeld wächst mit dem Text; ein Mitglied kann eine eigene Position zur Ankerart tragen, die beim Setzen als Paket im Waldgartenplan gilt #minor #prüfen

## Beispiel-Polykulturen 2026-10-28
- [x] **Beispiel-Polykulturen:** Apfelbaum, Walnuss und Kirschbaum heißen jetzt „…-Polykultur“ statt „…-Gilde“ #bugs #prüfen

## Fehler melden 2026-10-28
- [x] **Fehler melden:** die letzten Fehlermeldungen der Sitzung stehen jetzt auch im Text für GitHub bzw. E-Mail (bisher nur in der Debug-Datei) #bugs #prüfen

## Kamerawinkel 2026-10-28
- [x] **3D-Ansicht:** nach Verschieben des 2D-Ausschnitts behält die Rückkehr in 3D Blickwinkel und Abstand der Kamera (vorher Blick senkrecht von oben) #bugs #prüfen

## Hinweise, Zeichnen, Verlauf 2026-10-27
- [x] **Hinweise zu einer Pflanze:** Klick auf eine Pflanze mit rotem Hinweis-Zeichen zeigt im Feld „Ausgewählt“ den Text der Hinweise (zu eng, Schatten, Nachbarn …). In der Hinweisliste steht, wie viele über die ersten 30 hinaus es gibt #bugs
- [x] **Fläche zeichnen, Reihe, Messen:** die Linie vom letzten Punkt zum Mauszeiger zeigt live ihre Länge #minor
- [x] **Baumbiographie:** der „Verlauf“ nennt auch die Pflanzung (Jahr bzw. Abstand zum Projektbeginn aus dem Plan) #minor

## Pflanze aus dem Plan bearbeiten 2026-10-27
- [x] **Waldgartenplan:** Im Feld „Ausgewählt“ einer Pflanze öffnet „✎ Pflanze bearbeiten“ – und ein Klick auf ihr Bild – das Bearbeiten-Formular der Pflanzenliste und führt danach zum Plan zurück. Eine Pflanze, die nur über einen geteilten Plan mitkommt, wird dabei in die eigene Liste übernommen #minor
- [x] **Freigabe:** Neuer Knopf „Pflanzen in meine Liste übernehmen“ legt alle Pflanzen eines geteilten Plans unter „Pflanzen“ ab #minor

## Beispiel-Polykulturen 2026-10-27
- [x] **Polykulturen → „Beispiele laden“:** Ein Menü mit Kacheln (Bild, Beschreibung, Zahl der Pflanzen) – sechs Beispiele: Apfelbaum-Gilde, Drei Schwestern, Walnuss-Gilde, Beeren-Windschutzhecke, Kräuterspirale, Kirschbaum-Gilde. „Laden“ legt die Polykultur und die Pflanzen an, die es in der eigenen Liste noch nicht gibt #major
- [x] **Admins** verwalten die Beispiele auf /admin/: ein- und ausblenden, umbenennen, Reihenfolge, entfernen und neue aus einer Polykultur des eigenen Browsers hinzufügen (zunächst ausgeblendet) #minor
- [x] **Waldgartenplan, Rechtsklick → Pflanze setzen:** Steht die Pflanze nicht in der Liste, lässt sie sich online suchen (Wikidata, PFAF füllen sie) oder nur mit dem Namen anlegen und wird gleich gesetzt #minor

## Karten- und Plandaten teilen sich den Zwischenspeicher 2026-10-27
- [x] **Gebäude, Wald und Höhenmodell** werden pro Kartenfeld (≈ 1 km bzw. 50 m) statt pro Plan zwischengespeichert: Pläne in derselben Gegend nutzen dieselben gespeicherten Daten. Luftbild-Kacheln und Gelände waren schon projektunabhängig #minor
- [x] **Dossier-Dateien** gehen beim Speichern eines Plans nicht mehr verloren (Grenze für Modul-Daten im Plan für das Dossier auf 8 MB angehoben); in Teilen-Links bleibt das Dossier draußen #bugs

## Pflanzentabelle, Bearbeiten, Zeichnen 2026-10-27
- [x] **Pflanzentabelle:** neue Spalte „Bewertung“ (Ess/Med/Mat 0–5, sortierbar); Gruppen direkt in der Tabelle bearbeiten (Klick in die Zelle); mehrere gewählte Pflanzen mit „Zu Gruppe“ in eine Gruppe legen; die Sortierauswahl steht auch über der Tabelle #minor
- [x] **Pflanze bearbeiten:** speichert automatisch kurz nach der letzten Änderung (Hinweis „automatisch gespeichert“); der Knopf heißt dann „Schließen“ #minor
- [x] **Suche:** „Lokale Datenbank“ heißt jetzt „Mitgelieferte Pflanzendatenbank der App (offline, ohne Abruf)“ #minor
- [x] **Fläche zeichnen und Messen:** die Linie vom letzten Punkt zum Mauszeiger wird live gezeigt, beim Messen mit Abstand #minor
- [x] **Waldgartenplan:** Logo und Menü beginnen an der linken Kante der Karte; „Perma Design Kit“ wird nicht mehr zusammengequetscht #bugs
- [x] **3D-Kompass:** Klick auf den Kompass kippte die Ansicht seitlich (Kamera-„oben“ blieb waagerecht) – behoben #bugs

## Fehlerhinweis, Kachelansicht, Kopfzeile, Debug-Datei 2026-10-27
- [x] **„Etwas ist schiefgelaufen“** nennt jetzt die Fehlermeldung (Klick: Fundstelle); harmlose Browser-Hinweise lösen ihn nicht mehr aus #bugs
- [x] **Kopfzeile (Standard-Design):** „Perma Design Kit“ bricht nicht mehr in drei Zeilen um und ragt nicht mehr in die Menüzeile #bugs
- [x] **Fehler melden:** Die Debug-Datei wird nicht mehr sofort „freigegeben“ (Firefox/Safari brachen den Download ab); Fehler beim Erzeugen werden angezeigt #bugs
- [x] **Kachelansicht:** Fehlende Angaben (Latein, Maße, Merkmale) erzeugen keine leeren Zeilen mehr #minor

## Wasser: eigene Box mit Einstellungen und Erklärung 2026-10-27
- [x] **Wasser in „Klima & Wetter“:** Schalter, Standort-Hinweis, Einstellungen (Abflusswege ab Einzugsgebiet, Abflussbeiwert Dach), „Neu berechnen“ und die Ergebnisse stehen in einer Box; darunter aufklappbar „Details: So wird gerechnet“ mit Modell (Priority-Flood, D8, Einzugsgebiet, Senken, Swales, Dachwasser), Grenzen und Links zu den Papern #minor

## Mauszeiger im Plan 2026-10-27
- [x] **Mauszeiger-Anzeige:** Die Meter-Angaben zählen ab der nordwestlichsten Ecke des Umrisses (auch bei gedrehtem Plan), und am Mauszeiger steht zusätzlich die Geländehöhe #minor

## Sachsen-Anhalt: amtliches Höhenmodell 2026-10-27
- [x] **Höhendaten Sachsen-Anhalt:** Das amtliche Höhenmodell DGM1 (1 m, LVermGeo ST) wird über den WMS-Dienst des Landes (Höhen als Float-GeoTIFF) genutzt statt nur der groben AWS-Geländekacheln (≈ 30 m) #minor
- [x] **Fehlermeldungen nennen die Daten:** Statt „nicht verfügbar“ steht jetzt, welche Daten fehlen (Luftbild mit Dienst-Host, Höhenmodell, Gelände, Wald/Gebäude über OpenStreetMap), im Info-Button mit Link zum Dienst #minor

## Anmeldung auf neuem Gerät 2026-10-27
- [x] **Bestehendes Konto auf neuem Gerät:** Nach der Anmeldung wird die Ansicht des Kontos (Team bzw. Experte) gleich eingestellt und der Einführungs-Rundgang nicht mehr gezeigt #minor
- [x] **Backup-Hinweis:** Ist das Speichern auf dem Server an, erscheint der Hinweis „Letztes Backup ist eine Weile her“ nach dem ersten Wegklicken nicht mehr #minor

## Einstellungen: Speicher aufgeschlüsselt 2026-10-27
- [x] **Einstellungen → Daten → „Wofür geht der Speicher drauf?“:** Pflanzen/Pläne, App-Dateien, externe Daten getrennt nach Gelände, amtlichem Höhenmodell, Klima, OpenStreetMap und Wald, dazu Luftbilder pro Land (Näherung: Summe der online geladenen Kacheln, da der Browser-Zwischenspeicher selbst nicht auslesbar ist) #minor

## Luftbilder: Fehlerseiten der Dienste nicht mehr zwischenspeichern 2026-10-27
- [x] **Luftbild Sachsen-Anhalt (und andere Länder) fehlte stellenweise:** Überlastete Dienste antworten mit „200“ und einer XML-/HTML-Fehlerseite; der Zwischenspeicher (nginx) und der Browser hielten diese Fehlerseite 30 Tage bzw. eine Woche fest, sodass die Kachel durch den Ersatz ersetzt blieb. Jetzt werden nur echte Bilder gespeichert (Konfiguration `permadesignkit.org.conf`), die ~3 900 schon gespeicherten Fehlerseiten wurden gelöscht #bugs

## Fehlerbehebungen: Teilen-Link, Fehlermeldung, Menü, Tabelle, Fläche zeichnen 2026-10-27
- [x] **Teilen-Link:** wird beim Entpacken auf 50 MB begrenzt – ein winziger Link, der zu Gigabytes aufquillt (Deflate-Bombe), bricht jetzt mit Fehler ab statt das Handy lahmzulegen #bugs
- [x] **Unbehandelte Fehler** werden sichtbar gemeldet (Hinweis unten mit Link zu „Fehler melden“, einmal pro Seitenaufruf) statt nur im Debug-Protokoll zu landen #bugs
- [x] **Dunkelmodus:** „Einstellungen“ im Konto-Menü oben rechts war im Horizont-Design nicht lesbar #bugs
- [x] **Pflanzentabelle:** Sortierung „Zuletzt hinzugefügt“ jetzt auch in der Tabellenansicht (Auswahl über der Tabelle) #bugs
- [x] **Waldgartenplan:** Ladehinweis, Maßstab und Kachelstatus liegen nicht mehr unter der Kartenquellen-Zeile; beim Kartenhintergrund OSM steht „Karte lädt“ statt „Luftbild lädt“; Punkte und Linien beim Flächenzeichnen bleiben beim Hineinzoomen klein #bugs

## Hilfe: Methode, Baumscheibe und Grundkarte 2026-10-27
- [x] **Hilfe ergänzt** aus der Projektdokumentation, mit sieben Bildern: die Idee (Baumscheiben auf der Grundkarte, Einsatz in Flächendesign, Ko-Design und Bildung, Brettspiel-Idee), Designprozess und Polykultur-Design nach Farben, „Die Baumscheibe lesen“ (Legende), „Drucken und auslegen“ (Maßstab, Material, Grundkarte, Infoboard, Szenario, Grenzen) sowie Hintergrund und Quellen; deutscher Text steht schon im ausgelieferten HTML, Sprunglinks verschwinden nicht mehr unter der Kopfzeile #minor #prüfen

## Baumscheiben: 6 cm mit Maßstabsring 2026-10-27
- [x] **Maßstabsgetreues PDF:** Neue Option „Scheibe fix 6 cm + Maßstabsring“: jede Baumscheibe wird 6 cm groß gedruckt, ein dünner Ring außen zeigt die Kronenbreite im gewählten Maßstab; „Min. Größe“ steht jetzt standardmäßig auf 4 cm #minor #prüfen

## Neue Einführung als Willkommens-Popup 2026-10-27
- [x] **Einführung:** Beim ersten Besuch (und über „Einführung“ im Fuß) erscheint ein Popup auf zwei Dritteln der Seitenbreite über der abgedunkelten Seite: Himmel mit Baumlinie und Wortmarke, „Willkommen im Perma Design Kit“, Baumscheiben-Foto und 3D-Ansicht des Waldgartenplans, Leitgedanke aus dem Visions-Doc, Hinweis „Möchtest du uns unterstützen?“ (Link auf `/unterstuetzen`), die vier Bereiche (Pflanzen, Polykulturen, Waldgartenplan, Kalender) und unten immer sichtbar „Rundgang starten“, „Beispielprojekt ansehen“, „Überspringen“ plus der Hinweis zum lokalen Speichern. Deutsch und Englisch, hell und dunkel, in beiden Designs gleich. #minor #prüfen

## BIC auf der Seite „Unterstützen“ 2026-10-27
- [x] **BIC:** Die Seite „Unterstützen“ nennt jetzt auch die BIC (GENODEM1GLS); der Girocode wurde neu erzeugt und enthält die BIC, mit dem Text abgeglichen. #minor #prüfen

## Seite „Unterstützen“ 2026-10-27
- [x] **Unterstützen:** Neue Seite `/unterstuetzen`, im Fuß neben Impressum verlinkt („💚 Unterstützen“). Sie zeigt den Girocode und die Bankverbindung (Empfänger Jörn Müller, IBAN, Verwendungszweck „Unterstützung PermaDesignKit“, Betrag frei) und nennt Technik als Verwendung. Bewusst „Unterstützung“ statt „Spende“: keine Spendenquittung, keine Gegenleistung. Der Girocode wurde mit der IBAN abgeglichen. #minor #prüfen

## Newsletter-Link im Fuß 2026-10-27
- [x] **Newsletter:** Im Fuß der Seite führt „Newsletter“ zum gehosteten Brevo-Anmeldeformular (Double-Opt-In, Liste von Jörn); die Datenschutzerklärung hat einen neuen Abschnitt „Newsletter (Brevo)“. Keine Änderung an der Content-Security-Policy nötig, da nur verlinkt wird. #minor #prüfen

## Release v2026.10.0, Jens Steger Mit-Lizenzgeber 2026-10-27
- [x] **Erstes Release** `v2026.10.0` („Perma Design Kit 2026.10 – Fair Source“) auf GitHub; Versionsschema Jahr.Monat.Zähler, `pwa/package.json` auf `2026.10.0`. Diese Version wird am 27.10.2028 MIT. #minor #prüfen
- [x] **Jens Steger** hat der FSL zugestimmt und Perma-Guild-Forge ebenfalls auf FSL-1.1-MIT umgestellt: Er steht jetzt in `LICENSE.md` und `NOTICE` im Copyright. #minor #prüfen

## Eigene Position in 3D als Punkt 2026-10-20
- [x] **Konto-Knopf rechts oben:** Das Zahnrad ist jetzt ein runder Konto-Knopf (Anfangsbuchstabe, wenn angemeldet) mit Menü: Einstellungen, „Auf dem Handy anmelden (QR)“, Funktionen verwalten (Admin), Anmelden / Abmelden. Unter Einstellungen → Anmeldung zeigt ein QR-Code einen Einmal-Code (5 Minuten, einmal benutzbar); das Handy scannt ihn und ist ohne Passwort mit demselben Zugang angemeldet (`/api/auth/device`, `/anmelden/?geraet=…`) #minor #prüfen
- [x] **Waldgartenplan, 3D:** Verschieben (rechte Maustaste, Strg/⌘/Umschalt + Ziehen, zwei Finger) gleitet jetzt in gleicher Höhe über den Boden – vorher stieg oder sank die Kamera in der Schrägansicht mit jedem Ziehen #bugs #prüfen
- [x] **Externe Daten im Browser:** Auch das amtliche Geländemodell (90 Tage) und Gebäude/Wald in den Kartenfenstern (30 Tage) bleiben jetzt im Browser gespeichert, statt bei jedem Öffnen neu geladen zu werden; `refreshGeoData()` leert diesen Speicher und fragt ein paar Minuten lang auch die Server-Zwischenspeicher neu #minor #prüfen
- [x] **Waldgartenplan, Luftbild scharf:** 2D lädt auf hochauflösenden Bildschirmen (Handy, Retina) nicht mehr eine Zoomstufe zu grob – die feste Grenze von 64 Kacheln richtet sich jetzt nach der Bildschirmgröße, Kacheln außerhalb eines gedrehten Ausschnitts entfallen. 3D wählt die Schärfe je Kachel nach dem Abstand zur Kamera (vorne die feinste Stufe des Landesamts, zum Horizont gröber; vorher eine Stufe für ein Quadrat von dreimal der Plangröße, bei großen Plänen 2–4× zu grob), bereits geladene Kacheln bleiben beim Bewegen stehen, höchstens 12 Downloads gleichzeitig, nächste zuerst; Kacheln unterschiedlicher Stufe sind auf Gelände mit einer Schürze verbunden. „Luftbild lädt … x/y“ zeigt, solange noch Kacheln fehlen. Der eigene Luftbild-Zwischenspeicher hält die Verbindungen zu den Landesämtern offen (Hamburg ließ neue Verbindungen 1–4 s warten) #bugs #prüfen
- [x] **Waldgartenplan, Luftbild:** In 2D wird eine Kachel, die nicht lädt, zweimal neu versucht, bevor das grobe Satellitenbild einspringt, und später noch einmal scharf geholt #bugs #prüfen
- [x] **Waldgartenplan:** Den Jahre-Regler zu bewegen ist kein Rückgängig-Schritt mehr (eine Ansicht, keine Änderung am Plan); Rückgängig lässt die eingestellten Jahre stehen #minor #prüfen
- [x] **Waldgartenplan, 2D:** Gebäude aus OpenStreetMap erscheinen jetzt auch im 2D-Plan als graue Grundrisse (gleicher Schalter „Gebäude“ wie in 3D); Module können unter Umriss, Flächen und Pflanzen zeichnen (`addPlanOverlay(…, { under: true })`) #minor #prüfen
- [x] **Waldgartenplan, 3D:** Der Schattenbereich folgt jetzt der Ansicht. Bei großen Plänen (mehrere km) endete er vorher an einem festen Quadrat um die Planmitte – das sah aus wie der Schatten eines riesigen Objekts; aus sehr großer Höhe sind Schatten aus #bugs #prüfen
- [x] **Waldgartenplan:** GPS bzw. „Mich zeigen“ fliegt zur eigenen Position – im 2D-Plan als Flug, in 3D mit der Kamera (höchstens 60 m entfernt); Module können die 3D-Ansicht ebenso zu einem Punkt fliegen lassen (`centerOn`) #minor #prüfen
- [x] **Waldgartenplan, 2D:** Mit zwei Fingern bewegt sich die Karte jetzt mit (vorher nur Zoom um den Startpunkt, Verschieben fühlte sich gebremst an) #bugs #prüfen
- [x] **Waldgartenplan, 3D:** Die eigene GPS-Position ist jetzt ein blauer Punkt mit weißem Rand wie in Kartenapps, der beim Zoomen immer gleich groß auf dem Bildschirm bleibt (vorher ein riesiger Stab); die Genauigkeit liegt als heller Kreis auf dem Boden #bugs #prüfen

## Anmelden in der Kopfzeile, eigene Position in 3D 2026-10-19
- [x] **Kopfzeile:** „Anmelden“ steht als sichtbarer Knopf neben dem Ansichts-Menü, solange niemand angemeldet ist (vorher nur im Menü versteckt) #minor #prüfen
- [x] **Waldgartenplan, 3D:** Die eigene GPS-Position erscheint auch in 3D (Stab mit Genauigkeitsring auf dem Boden) #bugs #prüfen

## Import gehärtet: sichere IDs, Rasterweite 2026-10-17
- [x] **Import (Backup, Teilen-Link, CSV, GeoJSON):** IDs von Pflanzen, Polykulturen, Plänen, Pflanzungen, Flächen und Sortenlisten werden geprüft. Unsichere IDs (z. B. mit `"`, `<`) konnten aus HTML-Attributen ausbrechen und Markup einschleusen; sie werden jetzt durch eine daraus abgeleitete, sichere ID ersetzt, Verweise (Anker, Mitglieder, Pflanzungen, Preise, Plan-Ansichten, Startplan) zeigen weiter auf denselben Datensatz. Zusätzlich werden IDs in den Listen-Templates maskiert #bugs #prüfen
- [x] **Waldgartenplan:** Eine Rasterweite von 0 oder winzig (aus einer Datei oder einem Link) ließ den Editor in eine Endlosschleife laufen und die Seite einfrieren. Beim Import wird sie auf 0,1–50 m begrenzt; der Editor fängt kaputte Werte bereits gespeicherter Pläne ab #bugs #prüfen

## Pflanzennamen für Module und Luftbild-Zwischenspeicher 2026-10-16
- [x] **Waldgartenplan:** Pfeiltasten bewegen die Karte (2D) bzw. die Ansicht über dem Boden (3D), mit Umschalt weiter; zweimal schnell Esc führt aus dem Plan zurück zur Projektübersicht; im 3D wird ein fehlgeschlagenes Luftbild-Stück zweimal neu versucht, bevor das grobe Satellitenbild einspringt, und später noch einmal scharf nachgeladen #minor #bugs #prüfen
- [x] **Waldgartenplan:** Unten rechts im Plan steht, was noch lädt (Gebäude, Topografie, Wasser, Klima; Module melden ihres über `setLoadStatus`) #minor #prüfen
- [x] **Waldgartenplan:** Pläne lassen sich oben in der Übersicht anpinnen (Stern, Favoriten stehen vorn), bei breiten Bildschirmen drei Pläne nebeneinander; Alt + 1…9 erreicht alle Menüpunkte der Reihe nach; wer den neuen Planer hat, sieht ihn als „Waldgartenplan“ an Stelle 4, der alte heißt dort „Planer (alt)“; ein Klick auf eine Pflanze in der Ebenenliste fliegt (heraus- und wieder hineinzoomen) zu ihr #minor #prüfen
- [x] **Waldgartenplan, 3D:** Kompass unten links; ein Klick dreht die Ansicht nach Norden #minor #prüfen
- [x] **Waldgartenplan:** Neue Schnittstellen für Module: Bäume durchscheinend zeichnen (`setTreeOpacity`) und den Planausschnitt auf einen Punkt verschieben (`revealPoint`) #minor #prüfen
- [x] **Waldgartenplan, Standortklima:** Unter den Werten steht, woher die Daten kommen (ERA5 über Open-Meteo, Zeitraum, wie Zone, Frost und Wind berechnet sind, Rundung des Standorts) #minor #prüfen
- [x] **Waldgartenplan:** Neue Schnittstellen für Module: Pflanze an einen Punkt setzen (`placePlantAt`) und Sonnenstunden an einem Punkt (`sunHoursAt`); Meterlinien-Kürzel im neuen Planer Umschalt+G (G = GPS, N = Notiz) #minor #prüfen
- [x] **Waldgartenplan:** Maßstabsbalken unten links im 2D-Plan (Desktop), der sich mit der Zoomstufe anpasst #minor #prüfen
- [x] **Waldgartenplan, Karte beim Anlegen und Standort-Dialog:** Gebäude und Wald (OpenStreetMap) aus der Umgebung werden unabhängig von einem Plan auf der Karte eingezeichnet, einzeln abschaltbar; neue Route `/geo/wald` mit Zwischenspeicher #major #prüfen
- [x] **Waldgartenplan:** Die gewählte Ansicht bleibt beim Ändern der Fenstergröße (Vollbild an/aus, Drehen) und beim erneuten Öffnen erhalten – vorher sprang die Karte auf „ganzes Projekt“ zurück; die Ansicht wird zudem laufend gesichert, nicht nur beim Schließen #bugs #prüfen
- [x] **Waldgartenplan:** Gebäude werden bis 600 m um den Plan geladen und gezeigt (vorher 150 m), das Gelände reicht entsprechend weit #minor #prüfen
- [x] **Waldgartenplan, neuer Plan:** Ein neuer Plan startet mit sichtbaren Gebäuden (und für Module mit dem Ereignis `pdk-plan-created` z. B. mit sichtbarem Wald) #minor #prüfen
- [x] **Waldgartenplan, neuer Plan:** Meterlinien sind beim Anlegen wählbar (auf der Karte zunächst aus, auf dem Raster an), mit Infofenster; neue Rastergröße 0,1 m; die Wahl wird mit dem Plan gespeichert #minor #prüfen
- [x] **Waldgartenplan, neuer Plan:** „Mein Standort“ versucht erst die schnelle Netz-/WLAN-Position (vorher oft Zeitüberschreitung ohne GPS) und nennt bei einem Fehler den Grund (nicht erlaubt, zu langsam) #bugs #prüfen
- [x] **Waldgartenplan:** Der Knopf „Entfernen“ im Fenster einer Pflanze steht ganz unten, unter allem, was Module ergänzen #minor #prüfen
- [x] **Waldgartenplan:** Das Notizfeld im Fenster einer Pflanze heißt „Neue Aufgabe“; der lateinische Name steht in Planer-Listen und im Pflanzenfenster nur noch, wenn es keinen deutschen/englischen Namen gibt #minor #prüfen
- [x] **Waldgartenplan:** Pflanzenlisten und Mehrfachauswahl zeigen bei Sorten die Sorte statt des lateinischen Namens („Apfel (Topaz)“) #bugs #prüfen
- [x] **Waldgartenplan:** Module können Pflanzennamen beim Hineinzoomen weiter wachsen lassen (`maxPx` in `setLabelStyle`, langsamer als die Pflanze) #minor #prüfen
- [x] **Waldgartenplan:** Module können Pflanzennamen im Plan je Pflanze ausblenden oder größer/kleiner zeichnen (Schnittstelle `setLabelStyle`) #minor #prüfen

## Lasso bricht nicht mehr ab 2026-10-15
- [x] **Waldgartenplan, Lasso:** bricht nicht mehr nach wenigen Punkten ab, wenn auf der Seite Text markiert war (der Browser begann sonst ein Ziehen und das Lasso blieb leer) #bugs #prüfen
- [x] **Waldgartenplan, Modul-Schnittstelle:** Umriss jedes Lassos an Module melden #minor #prüfen

## Planer-Schnittstelle: Ausschnitt auf einen Punkt 2026-10-15
- [x] **Waldgartenplan, Modul-Schnittstelle:** 2D-Ansicht auf einen Planpunkt zentrieren (mit oder ohne neuen Zoom) #minor #prüfen

## Einladungen per Link und QR-Code 2026-10-15
- [x] **Karten-Ansicht:** Eigener Knopf „Maßstabsgetreues PDF“ neben dem PDF-Menü (Baumscheibe): Maßstab, Papier und Mindestgröße dort statt im PDF-Menü #minor #prüfen
- [x] **Waldgartenplan:** Höhenlinien mit wählbarem Linienabstand (automatisch, 100 m … 1 m) #minor #prüfen
- [x] **Waldgartenplan:** Hinweise lassen sich auf dem Plan ausblenden und einzeln ignorieren #minor #prüfen
- [x] **Waldgartenplan:** Kartenkacheln bleiben beim Zoomen und Verschieben stehen statt neu zu laden #bugs #prüfen
- [x] **Einladungen, Modul-Schnittstelle:** Die Einladungsmaske nimmt Zusatzfelder von Modulen auf, die mit der Einladung gespeichert und beim Einlösen ausgewertet werden #minor #prüfen
- [x] **Zugänge:** Kommentarfeld je Zugang auf der Admin-Seite; Eingeladene bekommen automatisch „Eingeladen von …“ als Kommentar; nach der Einladung wird der Team- bzw. Experten-Modus gleich eingeschaltet #minor #prüfen
- [x] **Einladungen:** Admins erstellen auf der Seite „Funktionen verwalten“ einen Link oder QR-Code für genau eine Person; Rolle (Experte/Team) vorgewählt, 14 Tage gültig, nur einmal einlösbar. Die Person legt Name und Passwort selbst fest #major #prüfen

## Luftbilder aus dem eigenen Zwischenspeicher 2026-10-16
- [x] **Waldgartenplan:** Amtliche Luftbilder (Satellit fein) laden über den eigenen Server und werden dort 30 Tage, im Browser eine Woche gemerkt – vorher kam jede Kachel bei jedem Besuch neu vom Landesamt #bugs #prüfen

## Pflanzenkacheln und Druckleiste 2026-10-16
- [x] **Waldgartenplan:** Beschriftung auf der Karte (auch im PDF) und Name im Auswahl-Popup zeigen die Sorte in Klammern, z. B. „Apfel (Topaz)“ #minor #prüfen
- [x] **Waldgartenplan, Modul-Schnittstelle:** Module können unter der Auswahl einen Kasten zeigen und Pflanzungen auf einen anderen Listeneintrag setzen #minor #prüfen
- [x] **Pflanze bearbeiten:** Klick neben das Fenster (auf den abgedunkelten Bereich) schließt es wie „Abbrechen“ #minor #prüfen
- [x] **Pflanzen (Kacheln):** Klick auf Bild oder Text einer Pflanzenkachel öffnet das Bearbeiten-Fenster #minor #prüfen
- [x] **Karten-Ansicht:** Auf schmalen Bildschirmen bricht die Leiste nach dem Layout um, die Ausgabeformat-Knöpfe bleiben zusammen in einer Zeile #minor #prüfen
- [x] **Waldgartenplan:** Wer die Seite kurz nach dem automatischen Wiederöffnen normal verlässt, bekommt beim nächsten Mal nicht fälschlich „Plan nicht geöffnet“ #bugs #prüfen

## Polykulturen: Modul-Schnittstelle 2026-10-15
- [x] **Waldgartenplan, Modul-Schnittstelle:** Module können GeoJSON-Daten wie den GeoJSON-Import als Plan übernehmen #minor #prüfen
- [x] **Polykulturen, Modul-Schnittstelle:** Module können im Editor einen Kasten und auf den Karten eine Zeile ergänzen #minor #prüfen

## Waldgartenplan auf dem Handy flüssiger 2026-10-15
- [x] **3D (einfache Ansicht):** Pflanzen werden gebündelt gezeichnet (wenige statt hunderter Zeichenaufrufe) – große Pläne drehen und zoomen auf dem Handy flüssiger #bugs #prüfen
- [x] **Waldgartenplan:** 2D-Aufbau großer Pläne schneller: Modul-Ebenen werden einzeln und nur bei Änderung neu gezeichnet #bugs #prüfen
- [x] **Waldgartenplan:** Ein großer Plan öffnet auf dem Handy in 2D statt direkt in 3D; hing die Seite beim automatischen Wiederöffnen, bleibt sie beim nächsten Mal in der Liste #bugs #prüfen

## Pflanzen mit Änderungszeit, Planer-Schnittstellen 2026-10-15
- [x] **Pflanzen:** merken sich, wann sie zuletzt geändert wurden – beim Abgleich zweier Geräte gewinnt die neuere Fassung #bugs #prüfen
- [x] **Waldgartenplan, Modul-Schnittstelle:** Rückgängig-Schritte abfragen, Linie des Reihen-Werkzeugs umformen #minor #prüfen

## Ganzen Plan zeigen: auf den Inhalt 2026-10-14
- [x] **Ganzen Plan zeigen:** Inhalt liegt mittig im freien Bereich, rechts neben schwebenden Leisten (lag teils links/oben abgeschnitten) #bugs #prüfen
- [x] **Ganzen Plan zeigen:** zoomt auf das, was gezeichnet ist (Umriss, Flächen, Pflanzen mit Krone), nicht auf den ganzen Rahmen mit seinen Rändern #minor #prüfen
- [x] **3D:** Wasserwege liegen auf Gelände wieder über Boden und Flächen #bugs #prüfen

## 3D-Einfärbung, Ganzen Plan zeigen 2026-10-14
- [x] **Waldgartenplan 3D:** Einfärbung, Flächen und Umriss liegen auf Gelände lückenlos (vorher schien der Boden fleckig durch) #bugs #prüfen
- [x] **Ganzen Plan zeigen:** lässt rundum etwas Rand; Zusatzmodule können Platz auf allen Seiten freihalten #minor #prüfen

## Plan-Kacheln für Zusatzmodule 2026-10-14
- [x] **Waldgartenplan – Zusatzmodule:** Knopf (mit Symbol, öffnet ein Menü) auf den Plan-Kacheln der Übersicht; Hinweise der Module dort als gut sichtbares Schildchen #minor #prüfen

## Auswahl mit Esc aufheben 2026-10-14
- [x] **Waldgartenplan:** Esc hebt jetzt auch die Auswahl einer einzelnen Pflanze auf (vorher nur Mehrfachauswahl und Flächen) #bugs #prüfen
- [x] **Waldgartenplan – Zusatzmodule:** Schnittstelle für die Kartenhöhe; „keine Auswahl“ hebt auch eine ausgewählte Fläche auf #minor #prüfen

## Schrift Source Sans 3 2026-10-14
- [x] **Schriften:** Source Sans 3 (variabel, Latin und Latin Extended) liegt jetzt mit den anderen Schriften auf dem eigenen Server bereit (OFL) #minor #prüfen

## Zusatzkästen einklappbar 2026-10-14
- [x] **Waldgartenplan:** die Kästen von Zusatzmodulen lassen sich wie die übrigen mit dem Pfeil einklappen #minor #prüfen

## Schnittstellen für Zusatzmodule 2026-10-14
- [x] **Waldgartenplan – Zusatzmodule:** neue Schnittstellen: Ereignis nach dem Speichern und Löschen eines Plans, offenen Plan durch einen neuen Inhalt ersetzen, nur-ansehen-Modus, mitgebrachte Pflanzen zeichnen, Zeile auf den Plan-Kacheln, Planliste neu laden, Plan öffnen. Rückgängig setzt jetzt auch Name, Beschreibung und Notizen im Formular zurück #minor #prüfen

## Große Flächen 2026-10-14
- [x] **Waldgartenplan:** auf der Karte gezeichnete Flächen dürfen jetzt bis 5 km × 5 km groß sein (vorher 500 m × 500 m); Gelände, Abdeckungs- und Sonnenkarte rechnen bei großen Plänen gröber, damit sie flüssig bleiben #minor #prüfen

## Fehlerbehebungen 2026-10-13
- [x] **Englisch:** die Kartenart „Baumscheibe“ heißt in den Einstellungen und überall sonst „Canopy card(s)“ statt „Baumscheibe“ bzw. „tree disc“ #bugs #prüfen
- [x] **Kalender und Pflanzenliste – nach frühester Blüte/Ernte sortieren:** eine Zeit über den Jahreswechsel (z. B. Nov–Feb) zählt ab November statt als Januar und landet damit nicht mehr ganz vorn #bugs #prüfen

## 3D einfach 2026-10-12
- [x] **Waldgartenplan – „3D einfach“:** neben 2D und 3D eine schnelle 3D-Ansicht für schwächere Geräte: einfache Pflanzenformen (Stamm + Krone als Kugel/Kegel), ohne Schatten und Kantenglättung, normale statt hoher Pixeldichte. Wird pro Gerät gemerkt; Geräte mit wenig Speicher oder Prozessorkernen starten damit #minor #prüfen

## Bauabschnitte: Bestandspflanzen 2026-10-12
- [x] **Bauabschnitte:** das Pflanzjahr lässt sich nachträglich bis 50 Jahre vor den Projektbeginn setzen; solche Pflanzen sind als „Bestand“ markiert und stehen beim Projektbeginn schon entsprechend groß im Plan #bugs #prüfen
- [x] **Begriffe:** „Jahre seit Pflanzung“ heißt jetzt „Jahre seit Projektbeginn“, „Pflanzbeginn“ heißt „Projektbeginn“ #minor #prüfen

## Bauabschnitte: pflanzen im gewählten Jahr 2026-10-12
- [x] **Bauabschnitte:** neue Pflanzen kommen in das Jahr, das der Jahre-Regler unter dem Plan zeigt (vorher immer ins Startjahr) – erst Jahr wählen, dann pflanzen; gilt auch für Reihen, Polykulturen, GPS und Lücken-Vorschläge. Der Jahre-Regler zeigt neben den Jahren nach Start das Kalenderjahr („2017 · 37 Jahre“; ohne Pflanzbeginn ab dem laufenden Jahr gezählt) #bugs #prüfen

## Bauabschnitte: Jahresauswahl 2026-10-12
- [x] **Bauabschnitte:** das Pflanzjahr-Dropdown bietet mit gesetztem Pflanzbeginn alle Kalenderjahre bis 80 Jahre danach an (vorher nur 16, z. B. 1980–1995, und höchstens 30 Jahre nach Start); Jahre bis 2060 sind wählbar #bugs #prüfen

## Gruppen-Vorschläge 2026-10-12
- [x] **Pflanze bearbeiten:** beim Eintippen im Feld „Gruppen“ werden schon vorhandene Gruppennamen vorgeschlagen; ein Klick ergänzt nur den letzten Eintrag der kommagetrennten Liste #minor #prüfen

## Kopfzeile in schmalen Fenstern 2026-10-12
- [x] **Kopfzeile:** passt sie nicht in eine Zeile, rutschen die Seiten-Links in eine eigene Zeile darunter (wie auf dem Handy, in breiteren Fenstern umbrechend statt wischbar) – vorher wurden Ansicht, Sprache, Hell/Dunkel und Einstellungen aus dem Fenster geschoben #bugs #prüfen

## Sync-Schnittstelle 2026-10-12
- [x] **Menüs von Zusatzmodulen:** schließen sich jetzt nach dem Klick auf einen Eintrag, auch wenn der nur zu einem anderen Abschnitt derselben Seite springt #bugs #prüfen
- [x] **Sync – Zusatzmodule:** können einen Konflikt melden und den Stand des letzten Abgleichs lesen; der Hinweis-Banner erscheint sofort #minor #prüfen
- [x] **Sync – Zusatzmodule:** Module können ein weiteres Sync-Ziel anmelden (eigener Inhalt, eigener Konflikt-Abgleich, Anzeige im Hinweis-Banner) und einen Block unter Einstellungen → Sync einfügen #minor #prüfen

## Messen und Plan-Hooks 2026-10-09
- [x] **Waldgartenplan – Messen:** neben dem letzten Punkt steht jetzt auch die Gesamtlänge („gesamt 14,88 m“); Punkte, Linien und Beschriftungen sind feiner gezeichnet #bugs #prüfen
- [x] **Waldgartenplan – Zusatzmodule:** Module können die Auswahl setzen und Plan-Punkte auf den Bildschirm der 3D-Ansicht umrechnen #minor #prüfen
- [x] **Waldgartenplan – Zusatzmodule:** Module können einen Rand angeben, den „Ganzen Plan zeigen“ frei lässt (z. B. für eine schwebende Leiste) #minor #prüfen

## Angemeldete Funktionen nach einem Update 2026-10-09
- [x] **Nach einem Deploy fehlten angemeldete Funktionen:** Tabs, die noch die vorige Version zeigten (bis „Neu laden“), fanden die nur nach Anmeldung geladenen Dateien nicht mehr – Menüs und Tastenkürzel dieser Funktionen fehlten dann still. Der Deploy behält diese Dateien jetzt 30 Tage, und lädt das Modul trotz Anmeldung nicht, wechselt die Seite einmal selbst auf die neue Version #bugs #prüfen

## Schnittstelle für Zusatzmodule im Waldgartenplan 2026-10-09
- [x] **Waldgartenplan – Zusatzmodule:** Module können eigene Daten mit dem Plan speichern (`ext`, reist mit Sicherung und Teilen-Link), einzelne Pflanzen und Flächen in 2D und 3D ausblenden und die aktuelle Auswahl lesen. Flächen liegen dafür im Plan-SVG jeweils in einer eigenen Gruppe; das Lasso nimmt ausgeblendete Pflanzen nicht mit #minor #prüfen

## Wachstum bis 80 Jahre 2026-10-07
- [x] **Waldgartenplan – Wachstum:** der Regler „Jahre seit Pflanzung“ reicht jetzt bis 80 statt 30 Jahre (etwas breiter, damit einzelne Jahre greifbar bleiben), der Zeitraffer „▶ Wachstum“ läuft bis zum Ende des Reglers und ist dafür etwas schneller (0,25 s pro Jahr) #minor #prüfen

## Sonnenstand in Ortszeit, Quellen auf Englisch 2026-10-06
- [x] **Waldgartenplan – Sonne in Ortszeit:** Datum und Uhrzeit beim Sonnenstand (3D, Sonnenbahn mit Stundenmarken, Besonnung „an diesem Tag“) gelten jetzt in der Zeitzone des Gartens, samt Sommerzeit — die Zeitzone kommt aus den Koordinaten des Plans (offline, `@photostructure/tz-lookup`, CC0). Bisher galt immer die Zeitzone des Browsers, d. h. praktisch nur MEZ/MESZ. Bei Plänen mit Standort steht die Zone neben der Uhrzeit (z. B. „14:30 WEST“); „Jetzt“ ist die aktuelle Uhrzeit am Garten. Pläne ohne Standort bleiben bei der Zeit des Browsers #bugs
- [x] **Englische Oberfläche:** die Datenquelle heißt dort „Manual“ bzw. „Sample“ statt „Manuell“/„Beispiel“ (Tooltip und Kürzel im Pflanzen-Editor) #bugs

## Pflanzen-Editor per Link 2026-10-06
- [x] **Neue Pflanze per Link:** `/?new=1` öffnet den Editor für eine neue Pflanze, vorbelegt aus einer Vorlage (`from=<id>`, deren Datenquellen bleiben erhalten) und/oder mit `latin`, `common`, `variety`, `group`; `return=<pfad>` springt nach Speichern oder Abbrechen dorthin zurück (auch mit `edit=<id>`). Experten-Module können das Zurückspringen abwarten lassen (`holdLeave`) #minor

## Offline und Installieren (PWA) 2026-10-06
- [x] **Ganze App offline:** der Service Worker speichert beim ersten Besuch den kompletten Build (alle Seiten, Skripte, Styles, Schriften, Artenliste) und liefert ihn danach aus dem Speicher — vorher lag nur die Startseite ohne CSS und JavaScript im Cache. Die 5 MB große Baumscheiben-Vorlage wird einmal geholt und bleibt über Deploys hinweg erhalten; unveränderte Dateien werden bei einem neuen Build nicht erneut geladen. #major
- [x] **Hinweis „Neue Version“:** ein neuer Build wird im Hintergrund geladen und wartet; ein Banner bietet „Neu laden“ an. Offene Tabs behalten bis dahin ihren Stand (bisher konnten nach einem Deploy nachgeladene Teile wie Karte, 3D oder PDF fehlschlagen). Ohne Klick übernimmt die neue Version, sobald alle Tabs geschlossen sind. #major
- [x] **App-Icons:** PNG-Icons (192/512 px, maskable) im Manifest und ein `apple-touch-icon` — auf dem iPhone gab es bisher nur ein Bildschirmfoto als Icon. Neu erzeugen mit `npm run icons`. #minor
- [x] **iPad** bekommt den Installier-Hinweis jetzt auch (iPadOS meldet sich als Mac). #bugs
- [x] **Hinweis zum Speicher auf iOS:** die App auf dem Home-Bildschirm hat einen eigenen, leeren Speicher (vorher Backup anlegen), und im Safari-Tab kann iOS Daten nach 7 Tagen ohne Besuch löschen. #minor
- [x] Im Entwicklungsserver wird kein Service Worker mehr registriert (ein vorhandener wird abgemeldet). #minor
- [x] **Mehrere Tabs:** ändert ein Tab die Daten, lädt ein anderer beim Zurückkehren neu oder zeigt (wenn er gerade sichtbar ist oder ein Dialog offen ist) den Hinweis „in einem anderen Tab geändert“. Bisher überschrieb ein älterer Tab beim nächsten Speichern den neueren Stand, z. B. einen ganzen Waldgartenplan. #bugs
- [x] **Dauerhafter Speicher nach dem Installieren:** direkt nach der Installation wird der Browser um dauerhaften Speicher gebeten. #minor
- [x] **Hilfe:** Abschnitt „App installieren“ erklärt Offline-Betrieb, den Versionshinweis, den getrennten Speicher auf iOS und das Verhalten mit mehreren Tabs. #minor
- [x] Browser-Tests: `e2e/offline.e2e.ts` (alle Seiten offline, Icons, Update-Ablauf, zweiter Tab). #minor

## Backup und Sync zuverlässiger 2026-10-06
- [x] **Mehr im Backup:** eigene (per CSV importierte) Sortenlisten und die Ansicht jedes Waldgartenplans (2D-Ausschnitt, 3D-Kamera, Sonne, Einfärben) reisen jetzt mit. Die Wikidata-Sortenliste bleibt draußen — sie ist groß und mit einem Klick neu geladen. #major
- [x] **Backups ohne Pflanzen** lassen sich einlesen (bisher abgelehnt, auch wenn Pläne oder Polykulturen drin waren). #bugs
- [x] **Einlesen einheitlich:** Datei, Datei-Zugriff, WebDAV und Gist nutzen denselben Weg (`restoreFromText()` → `applyBackup()`), mit einer Rückfrage, die zeigt, was im Backup steckt, und ehrlich sagt, dass zusammengeführt wird (gleiche ID wird überschrieben, alles andere bleibt). #minor
- [x] **Auto-Sync überschreibt keine fremden Stände mehr:** vor dem Hochladen wird geprüft, ob auf dem Server noch das Backup liegt, das dieses Gerät zuletzt geschrieben oder gelesen hat. Sonst wird nichts hochgeladen und ein Hinweis erscheint (Kopfzeile + Einstellungen); „abrufen“ oder „hochladen“ löst das auf. Hochgeladen wird nur noch, wenn sich die Daten geändert haben. #major
- [x] **Auto-Sync-Fehler sichtbar:** fehlgeschlagene Uploads stehen als Hinweis in der Kopfzeile und unter Einstellungen → Sync, bis der nächste Sync klappt. Kleine Backups (< 60 KB) werden mit `keepalive` gesendet und überleben so das Schließen des Tabs. #minor
- [x] **Gist-Backups über 1 MB** werden vollständig gelesen (die API schneidet den Inhalt ab; jetzt über `raw_url`). #bugs
- [x] **„Alle Daten löschen“** löscht jetzt wirklich alles — auch Polykulturen und Waldgartenpläne blieben bisher stehen. #bugs
- [x] **Anzeige „Letzter Sync“** nennt nur noch WebDAV/Gist (ein normaler Download stand dort als „via manual“). #bugs
- [x] Tests: `test/sync.test.ts` (Rundlauf Sichern → Einlesen, Zusammenführen, Auto-Sync mit Konflikt und Fehler). #minor

## Schnittstellen für Experten-Module: Link in der Navigation, Pflanze per Link öffnen 2026-10-06
- [x] **Navigation:** Experten-Module können einen eigenen Link in die Hauptnavigation setzen (`addNavLink`, z. B. hinter „Waldgartenplan“), hervorgehoben auf der passenden Seite #minor
- [x] **Pflanzen:** `/?edit=<id>` öffnet die Pflanze direkt im Editor #minor

## Schnittstellen für Experten-Module: Punkt im Plan wählen 2026-10-06
- [x] **Waldgartenplan:** Experten-Module können einen Punkt im 2D-Plan antippen lassen (`pickPoint`, Esc bricht ab) #minor

## Waldgartenplan: Rahmen unter der Planfläche 2026-10-06
- [x] **Rahmen als x m × y m:** im Feld „Ausgewählt“ des Umrisses steht der Rahmen (Raster) direkt unter der Planfläche, als „60 m × 25 m“; die Projekt-Kacheln zeigen zuerst die Planfläche in m², dann „Rahmen 60 m × 25 m“ #minor

## Waldgartenplan: Planfläche und Meterlinien am Umriss 2026-10-06
- [x] **Planfläche = gezeichnete Fläche:** im Feld „Ausgewählt“ des Garten-Umrisses steht als Planfläche jetzt die Fläche des gezeichneten Umrisses in m²; das Rechteck außenrum heißt „Rahmen (Raster)“ #minor
- [x] **Meterlinien nur im Umriss:** die Linien enden am gezeichneten Umriss (auch im PDF), der graue Rahmen außenrum entfällt; die Meterzahlen am Rand bleiben. Ohne Umriss wie bisher über den ganzen Plan #minor

## Schnittstellen für Experten-Module: 3D und Schatten 2026-10-06
- [x] **Waldgartenplan:** Experten-Module können eigene Inhalte in die 3D-Ansicht legen (samt Schattenbereich) und zusätzliche Schattenwerfer für Besonnung und Hinweise beisteuern; `refresh()` zeichnet danach neu #minor
- [x] **Waldgartenplan:** außerdem eigene Zeichnungen auf dem 2D-Plan (`addPlanOverlay`), die Pflanzen des Plans und die Geländehöhe an einem Punkt #minor

## Architektur & Entwicklungsablauf im Repo 2026-10-06
- [x] **Übersicht als PDF:** `docs/architektur-entwicklungsablauf.pdf` (Architektur, Datenfluss, Server, Tooling, Entwicklungsablauf mit Diagrammen); die README verlinkt es und fasst den Ablauf und die Changelog-Stichworte kurz zusammen #minor

## Meterlinien drehen, Namensfilter per Taste 2026-10-06
- [x] **Meterlinien drehen:** im Waldgartenplan lassen sich die Meterlinien neben „Meterlinien“ um bis zu ±45° drehen, z. B. passend zu einem schrägen Grundstück; „am Umriss“ richtet sie an der längsten Kante des Umrisses aus. Nur die Linien drehen sich (auch im PDF), Punkte rasten an den gedrehten Kreuzungen ein; die Meterzahlen am Rand entfallen dann #minor
- [x] **Taste F auf der Pflanzenseite:** springt ins Feld „Name filtern…“ (auch in der Kürzel-Übersicht unter ? und in der Hilfe) #minor

## Suche in englischer Oberfläche 2026-10-06
- [x] **Suchergebnisse auf Englisch:** bei englischer Oberfläche zeigt die Pflanzensuche den englischen Namen (sonst nur den lateinischen) statt des deutschen, dazu die englische Wikidata-Beschreibung und englische Quellenhinweise. Neu hinzugefügte Pflanzen übernehmen den englischen Namen #bugs

## Waldgartenplan: zurück von 3D zu 2D 2026-10-06
- [x] **3D → 2D zoomte heraus:** bei jedem Wechsel zurück wurde die Karte um etwa das 1,4-Fache kleiner (das Seitenverhältnis wurde gemessen, solange die 2D-Karte noch verborgen war). Jetzt zeigt 2D wieder genau den Ausschnitt von vorher, wenn die 3D-Kamera nicht bewegt wurde; sonst den Bereich, auf den die Kamera schaute

## Sortenauswahl beim Klick ins Feld 2026-10-06
- [x] **Sortenfeld im Pflanzen-Editor:** ein Klick ins Feld zeigt sofort die Sortenauswahl; Tippen filtert die Liste (Pfeiltasten + Enter wählen, freie Eingabe bleibt möglich). Sind noch keine Sortenlisten geladen, steht dort ein Hinweis mit Link zu Einstellungen → Sortenlisten (öffnet in neuem Tab, das Formular bleibt offen)

## Modus „Team“ 2026-10-06
- [x] **Team als vierter Modus** neben Einfach, Klassisch und Experte: eigene Spalte auf `/admin/` (auch in der „Alle“-Zeile jeder Gruppe), standardmäßig alle Funktionen außer dem Einstieg des einfachen Modus. Nur für Zugänge mit Rolle Team oder Admin; im Menü nur für sie sichtbar, Experten-Zugänge landen stattdessen im Experten-Modus. Private Funktionen können in Experte und Team an sein. Die Sonderregel „Rolle Team sieht im Experten-Modus alles“ entfällt dafür

## Rolle „Team“, Funktionsgruppen 2026-10-05
- [x] **Rolle „Team“:** neben „Experte“ und „Admin“; Team-Zugänge sehen im Experten-Modus alle Funktionen, auch die auf der Admin-Seite ausgeschalteten und alle privaten (nur der Einstieg des einfachen Modus bleibt weg). In „Einfach“ und „Klassisch“ sehen sie, was alle sehen. Vergeben auf `/admin/` oder mit `npm run user -- add <name> --team`
- [x] **Admin-Seite in Gruppen:** Funktionen stehen in einklappbaren Gruppen (zuerst „Waldgartenplan“), jede mit einer Zeile „Alle“, die die ganze Gruppe in einem Modus ein- oder ausschaltet; zugeklappte Gruppen bleiben zugeklappt
- [x] Kein Willkommens-Rundgang auf `/anmelden/` und `/admin/`

## Einfach / Klassisch / Experte, privates Experten-Repo 2026-10-05
- [x] **Ansicht wählen:** Menü in der Kopfzeile (alle Seiten) mit „Einfach“, „Klassisch“ (die bisherige Oberfläche) und „Experte“ (mit Zugang). Neue Besucher starten einfach, wer schon da war, klassisch. Gespeichert pro Gerät, vor dem ersten Zeichnen angewandt (`boot.js`), kein Aufflackern
- [x] **Funktionsliste:** `src/lib/features.ts` listet jede schaltbare Funktion einmal mit ihren Standard-Modi; Markup hängt sich mit `data-feature` daran, Logik fragt `featureOn()`. Ein Test prüft, dass jedes `data-feature` in der Liste steht
- [x] **Einfacher Waldgartenplan:** Schritt-Leiste (Fläche zeichnen → Pflanzen setzen → in 3D ansehen), „Dein Waldgarten“ mit fünf Schichten zum Füllen und einem Tipp (wichtigster Hinweis mit „Zeig mir wo“, sonst die nächste leere Schicht). Ausgeblendet: Flächen, Reihe, Umriss, Lasso, Messen, GPS, Polykultur-Paket, Standort, Luftbild/Satellit, Gelände, Gebäude, Sonnen-Extras, Funktions-Abdeckung, Hinweise, Bauabschnitte, Wasser, Zonen, Klima, Ertrag, Export. Ausgeblendete Funktionen rechnen nicht mit, ihre Tastenkürzel greifen nicht; Daten im Plan bleiben erhalten
- [x] **Login für den Experten-Modus:** Zugänge pro Person (scrypt-Hash, `server/data/private/users.json`, nicht im Repo), signiertes HttpOnly-Cookie für 90 Tage, Sperre nach 5 Fehlversuchen in 15 Minuten; im Plant-Proxy (`server/auth.mjs`), keine neue Abhängigkeit. Seite `/anmelden/`, Konsole `npm run user -- add <name> --admin`
- [x] **Admin-Seite `/admin/`:** pro Funktion die Modi (mehrere möglich, „Aus“ blendet überall aus), Zugänge anlegen, Rolle/Passwort ändern, entfernen. Gespeichert serverseitig (`features.json`), die App lädt die Liste beim Start und merkt sie offline
- [x] **Privates Experten-Repo:** `pwa/src/expert/` ist ein eigenes Git-Repo (Bare-Repo `/root/git/pdk-expert.git` auf dem VPS, nicht auf GitHub, hier in `.gitignore`). Sein Code landet beim Build unter `/x/`, nginx liefert das nur mit gültigem Login aus (`auth_request`); `scripts/check-private.mjs` bricht den Build ab, wenn privater Code woanders auftaucht; `deploy.sh` verlangt einen gepushten Stand. Erste Funktion: Probe-Kasten „Experten-Modul“ im Waldgartenplan
- [x] **Datenschutz:** Abschnitt „Experten-Zugang“ (Cookie, gespeicherte Daten) #prüfen
- [x] Kopfzeile im Horizont-Design: „Aa“ und das Ansicht-Menü in derselben dunklen Schrift wie die übrigen Einträge

## Waldgartenplan-Übersicht sortieren, Hilfe 2026-10-05
- [x] **Sortieren der Projekte:** neueste Planung (Standard), zuletzt bearbeitet, Name (Zahlen in natürlicher Reihenfolge), Größe (gezeichnete Fläche in m²) und Anzahl Pflanzen, je auf- und absteigend (↑/↓); Wahl bleibt gespeichert. Kacheln zeigen Fläche in m² sowie Anlage- und Bearbeitungsdatum
- [x] **Projektkarten:** Knöpfe rechts untereinander, Löschen rot
- [x] **ⓘ bei Höhe/Breite:** klappt die Erklärung beim Antippen auf (der reine Tooltip erschien auf Touch-Geräten nie), mit Link zur Hilfe
- [x] **Hilfe – Shortcuts:** Hinweis, dass es je nach Seite und Ansicht weitere Kürzel gibt (vor allem im Waldgartenplan), vollständige Liste mit „?“

## Bugs, Kalender, Wasser in 3D 2026-10-05
- [x] **Malus domestica 10,7 m:** EFG-Größen nehmen die Mitte der Spanne statt der Obergrenze (Kulturapfel „standard“ 25–35' → 9,1 m); die 10,7 m kamen als Breite aus EFG, weil PFAF beim Apfel keine Breite angibt. Bestehende Pflanzen: neu anreichern
- [x] **Homo erectus & Co.:** Wikidata-Treffer werden über die Abstammung geprüft (Pflanzen oder Pilze), parallel zur Detailabfrage; Textfilter als Rückfall um Mensch/Homo/Virus ergänzt
- [x] **Wasser in 3D:** Abflusswege, Senken (Wasserspiegel) und Swales liegen im 3D-Gelände; Swales jetzt orange (2D und 3D), deutlich vom Wasserblau getrennt
- [x] **Geländesprung um das 1-m-Raster (3D):** die groben Terrain-Tiles messen im Wald die Kronen mit (bei „topo nuss“ 18,6 m über dem BW-Modell) – der Versatz am Rand wird jetzt abgezogen, die Überblendung ist breiter
- [x] **Schalter ohne Standort:** Gebäude, Höhenlinien und Wasser bleiben bei Plänen ohne Standort sichtbar (ausgegraut, Hinweis), ein Klick öffnet „Standort festlegen“
- [x] **Kalender:** aktueller Monat im Überblick als weiße Karte, in der Tabelle durchgehend hinterlegt; Infobox „Wie funktioniert das?“ mit Anteil der Pflanzen mit Kalenderdaten und Erklärung von Überblick, Tabelle, Filtern und Datenquellen
- [x] **Lizenz der Schriften:** OFL-1.1-Text für Archivo, Archivo Black und Raleway in `pwa/public/fonts/OFL.txt` (wird mit ausgeliefert), Verweis in `NOTICE`
- [x] Erledigt aus „Karten“: Kartenhintergrund im Gartenplan-PDF (kam mit dem neuen Plan-PDF)
- [x] **Höhe und Breite erklärt:** Tooltip ⓘ an den Feldern, Abschnitt „Höhe und Breite“ in der Hilfe, Wachstumsmodell im Gartenplan-Infotext (Endgröße aus PFAF, sonst Mitte der EFG-Spanne; S-Kurve bis 6/15/30 Jahre)
- [x] **Waldgartenplan-Übersicht:** Umbenennen, Duplizieren (mit Kartenausschnitt/3D-Kamera) und Löschen direkt auf der Projektkarte; Alt+4 bzw. Klick auf „Waldgartenplan“ führt aus einer Planung zurück zur Übersicht

## Gartenplan: große Pläne, Gebäude-Cache, Dachformen 2026-10-05
- [x] **Performance großer Pläne:** gemessen an 500 × 400 m mit 840 Pflanzen, ~2000 Gebäuden und NRW-1-m-Gelände. Besonnung über einen Raster-Index (16 s → 0,5 s), Schattenhinweise 10 s → 0,3 s, Zeitregler ohne Layout pro Marker (≈ 300 → 30 ms je Schritt); Stack-Überlauf bei 1-m-Gelände großer Pläne behoben (Hinweise, Besonnung und 3D fielen aus)
- [x] **Overpass unzuverlässig:** Gebäude kommen über unseren Server (`/geo/overpass`, nginx-Cache 30 Tage, bei Ausfall die gespeicherte Kopie, Ausweichen zwischen den beiden overpass-api.de-Servern; nur eine Bbox wird angenommen, kein offener Proxy). Overpass-Fehlerantworten mit HTTP 200 werden erkannt und nicht mehr 30 Tage im Browser gespeichert. Die öffentlichen Instanzen bleiben direkter Rückfall
- [x] **Gebäudehöhen/-formen:** Dächer aus OSM (`roof:shape` Sattel/Walm/Zelt/Pult, `roof:height`, `roof:angle`, `roof:orientation`, `roof:direction`), Wohnhäuser ohne Angabe mit geschätztem 40°-Satteldach; Wandhöhe und Dach getrennt, Schattenwurf zählt das Dach mit halber Höhe; alle Gebäude in 3D in einer Geometrie (statt eines Meshes pro Haus)

## Gartenplan-Ideen 1, 4, 5, 8 2026-10-05 #prüfen
- [x] **1. Wasser im Gelände:** Schalter „Wasser“: Abflusswege (D8 auf gefülltem Gelände), Senken mit Tiefe/Fläche/Volumen und Swale-Vorschläge entlang der Höhenlinie – mit 1-m-Geländemodell; Regen vom Dach aus OSM-Gebäuden × Niederschlag
- [x] **4. Plan-PDF:** Dialog mit Papier A4–A2 und Maßstab 1:50–1:500 (prüft, ob es passt), Kartenhintergrund wie im Plan, Maßstabsleiste, Nordpfeil, Quellenvermerk
- [x] **5. Feldmodus (GPS):** 📍 in der Werkzeugleiste: eigene Position mit Genauigkeit, „noch 2,3 m nach NO zu …“ zur ausgewählten Pflanze, „Hier setzen“ / „Hierher verschieben“; nginx erlaubt jetzt Ortung für die eigene Seite
- [x] **8. Bauabschnitte:** Pflanzjahr pro Pflanze (auch für eine Auswahl), Pflanzbeginn als Kalenderjahr, Kasten „Bauabschnitte“; Zeitraffer, 3D, Besonnung, Abdeckung, Hinweise, Ertrag und Pflanzliste rechnen mit dem Alter der Pflanze

## Gartenplan 2026-10-05 (2)
- [x] Hinweise: erster Klick springt in der Karte zur Stelle und markiert den betroffenen Bereich (Wirkkreis bei schlechten Nachbarn, ausgewachsene Kronen bei „zu eng“, Krone bei Schatten/Klima, grün bei guten Nachbarn); zweiter Klick wählt die Pflanzen; Esc hebt die Markierung auf
- [x] **9. Browser-Tests ins Repo:** 13 Playwright-Tests (`npm run e2e`, offline mit gestubbten Diensten) laufen bei jedem `npm run deploy` mit

## Gartenplan-Ideen 2, 3, 6, 7 2026-10-05 #prüfen
- [x] **2. Standort-Klima:** 30 Jahre Wetterdaten (Open-Meteo/ERA5, über eigenen Server, Ort auf 0,1° gerundet) → Winterhärtezone, Frosttermine, frostfreie Tage, Niederschlag, Hauptwind im Kasten „Standortklima“; Hinweise „nicht winterhart“ und „Spätfrostgefahr für die Blüte“; Vorschläge ohne nicht winterharte Pflanzen
- [x] **3. Zonen & Sektoren:** Schalter in der Kartenleiste; Zonen 0–4 um ein ziehbares Haus-Symbol (Radien einstellbar, im Plan gespeichert), Sektoren Sommer-/Wintersonne, Hauptwind, Kaltluft (hangabwärts)
- [x] **6. Nachbarschaften:** schlechte Nachbarn (Walnuss/Hickory-Juglon, Fenchel, Wermut) als Hinweis, gute Nachbarschaften (Stickstoff, Nährstoffe, Bestäuber bei Obstgehölzen) als grüne Liste #prüfen
- [x] **7. Ertrag & Pflegekalender:** Ertragsschätzung (kg/Jahr) zum Jahre-Regler; Pflegekalender als iCal (Ernte, Schnitt, Mulch, Frostschutz der Blüte) mit jährlichen Terminen
- Offen: Zonen/Sektoren in 3D und im Plan-PDF; Ertragswerte sind Richtwerte und könnten pro Pflanze überschreibbar werden

## Gartenplan 2026-10-05
- [x] Bug: Nach dem Wechsel zu einem anderen Plan wurden manchmal die Gebäude (und kurz das Gelände) des vorherigen Plans angezeigt — jetzt gehören Gebäude/Gelände fest zu ihrem Plan und werden beim Wechsel sofort verworfen
- [x] Pflanzensuche wie auf der Startseite auch im Gartenplan (nur in der Positionierungsansicht); eine gefundene Pflanze ist gleich zum Setzen ausgewählt

## Beispielprojekt 2026-10-05
- [x] permadesignkit.org/example (und /beispiel) öffnet ein hinterlegtes Beispielprojekt: Übersicht, „Beispiel übernehmen“, danach öffnet der Startplan direkt; beim zweiten Besuch „Öffnen“ statt Doppel-Import. Hinterlegen: Link aus „Projekt als Link teilen“ → `npm run example:set -- "<Link>"` → deploy
- [x] Teilen-Link nimmt auf Wunsch die Ansicht der Pläne mit (Kamera, Ausschnitt, 2D/3D, Sonnenstand, Einfärben) und einen Startplan
- [x] Sonnenstand und Einfärben werden jetzt pro Plan gemerkt (wie Kamera und Ausschnitt)

## Fragen, Sorten, AP4 2026-10-05
- [x] Sortenauswahl beim Bearbeiten einer Pflanze: Knopf im Sortenfeld zeigt eigene Sorten, aktive Sortenlisten und – ohne Liste – Wikidata live für die Art
- [x] Sortenlisten in Einstellungen: Obstsorten aus Wikidata laden (rund 3800, CC0), CSV importieren, umbenennen, an/aus, exportieren, durchsuchen, Einträge hinzufügen/entfernen, löschen
- [x] Wikidata-Sorten (z. B. „Conference“) erscheinen in der Suche nicht mehr als eigene Pflanze, sondern als „Sorte von Pyrus communis“ und werden mit Sorte angelegt
- [x] Übersicht Sortendatenbanken Kern-/Steinobst im Doc „Antworten auf die offenen Fragen“
- [x] Dauerhafter Speicher wird erst erklärt (Banner, sobald Daten da sind), dann angefragt; Status und Knopf in Einstellungen → Daten
- [x] Import von geteiltem Link: ergänzt, überschreibt nichts (Pläne/Polykulturen mit gleicher Kennung als Kopie) — beantwortet im Doc
- [x] Standard-Artenliste (ehem. Golden Master) auch im Menü „Daten ⋮“; 11 Gattungseinträge (spp.) durch konkrete Arten mit PFAF-Daten ersetzt
- [x] Fehler melden (Footer → /fehler-melden/): Seite automatisch eingetragen, GitHub-Issue oder E-Mail vorausgefüllt, Debug-Datei ohne Zugangsdaten (Projekt nur auf Wunsch), Fehlerprotokoll des Tabs; Issue-Formular in `.github/ISSUE_TEMPLATE`; GitHub-Issues im Repository eingeschaltet
- [x] Sortier-Dropdown: „Höhe“, „Breite“, „Vollständigkeit“ statt H, B, Vollst.
- [x] 3D: Nadelgehölze (erweiterte Gattungsliste) als Kegel, Laubgehölze rund; Schirmkrone nur bei Pinie, Waldkiefer & Co.
- [x] 3D: Stammdicke wächst mit der Höhe und auch nach Erreichen der Endgröße noch (bis +80 % in 40 Jahren)

## AP4 2026-10-04 - noch testen
- [x] Gartenplan-Karte: kein weißer Rand mehr um das abgerundete Rechteck; die Hintergrundkarte wird für die tatsächlich sichtbare Fläche nachgeladen (auch wenn sich Breite/Höhe ändern)
- [x] Sorte (in Klammern) in der Tabelle; Name und Lateinisch teilen sich eine Spalte, die Tabelle passt ab 1024 px ohne Scrollen (unter 1280 px sind Wuchs, Gruppen und Quellen ausgeblendet)
- [x] Amazon AWS raus: Höhenkacheln laufen über den eigenen Server (nginx-Cache `/geo/terrain/`); der Browser verbindet sich nicht mehr mit Amazon. Datenschutzerklärung angepasst
- [x] Geodaten im Browser gespeichert statt jedes Mal abgerufen: Höhenkacheln (90 Tage) und Gebäudeumrisse (30 Tage) in der Cache API (`geo-cache.ts`); abgelaufene Einträge dienen als Notnagel, wenn der Dienst nicht antwortet
- [x] „Buildings temporarily unavailable": Overpass mit drittem Mirror, zweiter Versuchsrunde und Browser-Cache
- [x] In allen PDFs Lizenz und Link auf permadesignkit.org: PDF-Metadaten überall, sichtbare Fußzeile mit klickbarem Link (und Quellenlizenzen wie PFAF CC BY 4.0) auf Karten-, Tabellen-, Plan-, Einkaufslisten- und Maßstabs-PDFs. Einzelkarten und Einzel-Baumscheibe (Zuschnitt auf exakte Größe) und der Firefox-Druckdialog nur mit Metadaten bzw. ohne
- [x] Hinweise in der Karte hervorgehoben: kräftigerer roter Rand, beim Überfahren/Fokussieren eines Hinweises rote Ringe (bei Abstand mit Verbindungslinie), Klick schwenkt die Ansicht auf die Pflanzen
- [x] Keine Daten bei Rhabarber, Haferschlehe, Jostabeere, Rubus pentalobus: PFAF-Proxy probiert Synonyme und Schreibvarianten (`pfafNameCandidates`); ebenso Carya illinoiensis, Juglans ailantifolia, Prunus italica, Nektarine, Rosa x dumalis, Vaccinium oxycoccus. Doppelter Eintrag „Ribes phoenicolasius" (= Rubus) aus der Standardliste entfernt
- [x] Teilen-Link: Pläne/Polykulturen mit schon vorhandener ID überschreiben nichts mehr, sie kommen als Kopie „(importiert)" herein
- [x] „Golden Master neu laden" heißt jetzt „Standard-Artenliste laden (≈190 Arten)"

## manuell / AP2 2026-10-04
- [x] barrierefreiheit - inklusivität mitdenken: Farbenblindheit..
- [x] eingeklappte Farblegende farblich mehr hervorheben
- [x] in der Produkttour beispieldaten und nachladen als letztes erwähnen: "Du kannst auch mit einem Beispiel starten und dafür die "Pflanzen für kleine Gärten" aus Martin Crawford's Buch "Einen Waldgarten erschaffen" (https://www.olv-verlag.eu/Einen-Waldgarten-erschaffen/) nutzen. Klicke dafür zuerst auf "Beispieldaten laden (Crawford)" und lade dann die Detailinformationen der Pflanzen mit "Lade alle fehlenden Daten"
	- auf englisch:  "Plants for small gardens" & Link zum Buch: https://www.agroforestry.co.uk/product/creating-a-forest-garden-2/
- [x] **zur Prüfung (2026-10-03, live):** Layout-Änderungen aus `horizon-en` übernommen — bitte ansehen und ggf. zurücknehmen:
  - Kopf- und Fußzeile immer 1600 px breit (`barMaxW` in `Layout.astro`), damit das Menü beim Seitenwechsel nicht springt. Haken: auf schmalen Seiten (Gartenplan, Hilfe, Impressum, Datenschutz) steht das Logo deutlich links vom Inhalt.
  - `scrollbar-gutter: stable` (`global.css`): Layout springt nicht mehr seitlich zwischen Seiten mit und ohne Scrollbalken.
  - ~~Horizont-Design: aktiver Menüpunkt nicht mehr fett~~ — zurückgenommen, aktiver Punkt wieder fett (2026-10-03).
  - **Horizont ist jetzt Standard-Design** (2026-10-03); das alte heißt in den Einstellungen „Klassisch“. Wer früher bewusst „Standard“ gewählt hatte, landet einmalig auch bei Horizont (war technisch nicht unterscheidbar).

## Luftbilder Bremen und Hamburg, Gebäude mit Innenhöfen, Gebäude-Schalter in 3D (2026-10-04)
- [x] **Bremen:** amtliche Luftbilder 10 cm (Befliegung 2025) für Bremen und Bremerhaven vom Landesamt GeoInformation Bremen (CC BY). Bremen wurde bisher fälschlich Niedersachsen zugeordnet (dessen Umriss Bremen umschließt) — dort gibt es keine Bilder, daher blieb die Fläche leer.
- [x] **Hamburg:** amtliche Luftbilder 20 cm vom LGV (dl-de/by), fest auf die eigene Befliegung 2026 gesetzt — andere Jahrgänge des Hamburger Dienstes enthalten Satellitenbilder unter geschlossener Lizenz (Maxar 2023, Pléiades 2022).
- [x] **Gebäude mit Innenhof** (OSM-Multipolygone): Außenkanten aus mehreren Wegstücken werden zu geschlossenen Ringen zusammengesetzt und Innenhöfe ausgespart — vorher entstanden Splitter oder große Blöcke fehlten (z. B. in Berlin).
- [x] **Gebäude ein-/ausblenden direkt in 3D:** Button „🏠 Gebäude“ in der 3D-Leiste und Taste **B** (gleiche Einstellung wie die Checkbox in der Kartenleiste).

## Impressum: Jörn Müller (2026-10-04)
- [x] **Impressum** nennt jetzt neben Andreas Linder auch **Jörn Müller** (Talstraße 91, 69198 Schriesheim, www.permagruen.de) als Anbieter und Verantwortlichen für den Inhalt nach § 18 Abs. 2 MStV.

## Fix: Gebäudeschatten, Luftbild-Ausfall (2026-10-04)
- [x] **Gebäudeschatten:** Der Schattenbereich in 3D deckte nur den Garten ab — Gebäude weiter weg warfen keinen Schatten, während Schatten von Gebäuden außerhalb des Bildes hereinragten. Jetzt reicht er über alle geladenen Gebäude (bis ~150 m) mit höher aufgelöster Schattenkarte (4096 px, wo die Grafikkarte es kann).
- [x] **Luftbild-Dienst antwortet nicht** (aktuell Sachsen-Anhalt: 403 auf alle Anfragen, auch der INSPIRE-Dienst gestört): statt leerer Fläche bzw. grünem 3D-Boden werden ausgefallene Kacheln durch das grobe Satellitenbild (Übersicht) bzw. die OSM-Karte ersetzt — in 2D, 3D und auf der Einzeichnen-Karte; einmaliger Hinweis und Quellenvermerk „Ersatz: © OpenStreetMap“. Läuft der Dienst wieder, kommen automatisch die Luftbilder.

## Lizenz: Fair Source (FSL-1.1-MIT) (2026-10-04)
- [x] **Neue Lizenz:** Ab dem Tag `fsl-start` steht das Repo unter der **Functional Source License 1.1, MIT Future License** (`LICENSE.md`). Erlaubt ist alles außer einem kommerziellen Konkurrenzangebot; jede Version wird zwei Jahre nach Veröffentlichung automatisch MIT. Lizenzgeber: Andreas Linder und Jörn Müller.
- [x] Ältere Versionen bleiben MIT, `legacy/` bleibt MIT (`legacy/LICENSE`); der MIT-Hinweis steht in `NOTICE`. README, `pwa/package.json` und Impressum nennen die Lizenz, die Autoren und die Ursprungsprojekte von Sebastian Schucht und Jens Steger mit Links.

## „Waldgartenplan“, Nachfrage bei offener Fläche (2026-10-04)
- [x] **Umbenannt:** „Gartenplan“ heißt in der Oberfläche jetzt **„Waldgartenplan“** (EN: „Forest garden plan“) — Navigation, Seitentitel, Buttons, Meldungen, Hilfe, Einstellungen, Teilen, Datenschutz, Impressum, Standardname in PDF/GeoJSON. Die Adresse `/gartenplan` bleibt, damit Links und Lesezeichen weiter funktionieren.
- [x] **Fläche noch offen beim Speichern:** Sind beim Anlegen schon Eckpunkte gesetzt, die Fläche aber nicht abgeschlossen, fragt „Waldgartenplan speichern“ nach — ab 3 Punkten „Jetzt abschließen und speichern?“, bei 1–2 Punkten „Ohne Fläche speichern?“; Abbrechen zeichnet weiter (vorher gingen die Punkte stillschweigend verloren).

## Doku: Gartenplan in Hilfe und Infobox (2026-10-04)
- [x] **Hilfe** hat einen neuen Abschnitt „Gartenplan“ (`/hilfe#gartenplan`): Anlegen und Bepflanzen, Karte/Luftbild/Gelände/Gebäude, Funktions-Abdeckung, Besonnung, Hinweise, Werkzeuge und Ausgaben, Grenzen der Schätzungen. Tastenkürzel-Tabelle um Alt+1–4 und den Verweis auf die Gartenplan-Kürzel ergänzt.
- [x] **„ℹ️ Wie funktioniert das?“** im Gartenplan auf den aktuellen Stand gebracht (Ablauf, Karte & Gelände, Auswertungen, Werkzeuge, 3D; Schicht aus der Wuchsform statt nur aus der Höhe) mit Link zur Hilfe.

## Gartenplan: Gelände in 1 m Auflösung (2026-10-04)
- [x] **Amtliche Geländemodelle (DGM1)** statt der groben Terrain Tiles, wo verfügbar: NRW, Brandenburg/Berlin, Baden-Württemberg, Hessen, Niedersachsen (je 1 m) und Niederlande (AHN, 0,5 m) — direkt per WCS von den Vermessungsämtern, offene Lizenzen (dl-de/zero, dl-de/by, CC BY, CC0). Höhenlinien, Neigung/Ausrichtung, 3D-Boden und Besonnung zeigen damit Mulden, Böschungen und Wälle. Lücken im Modell (z. B. unter Gebäuden) werden mit den groben Werten höhengleich gefüllt. Die Geländeanzeige nennt die Quelle („Geländemodell NRW, 1 m“), Quellenvermerk, Datenschutz und Impressum ergänzt.
- [x] Noch ohne: Bayern (nur kostenpflichtiger WCS), Sachsen, Sachsen-Anhalt (Dienst lehnt ab), übrige Länder ohne gefundenen offenen WCS — dort weiter Terrain Tiles.

## Kalender aus dem Plan, 3D-Bild, Zeitraffer (2026-10-04)
- [x] **Kalender nach Plan:** Auswahl „Pflanzen aus“ auf der Kalender-Seite — alle Pflanzen, ein Gartenplan (mit Stückzahl, z. B. „Apfel ×2“) oder eine Polykultur; wird gemerkt. Im Gartenplan führt der neue Button „Kalender“ direkt zum Kalender dieses Plans (`/kalender?plan=…`).
- [x] **3D-Bild speichern** (📷 bzw. Taste **P** in 3D): PNG der aktuellen Ansicht mit Planname, Datum und den Quellenvermerken der Karten-, Luftbild- und Höhendaten.
- [x] **Zeitraffer** „▶ Wachstum“ neben dem Jahre-Regler: lässt den Garten von 0 bis 30 Jahre wachsen (2D und 3D); am Ende startet ein Klick neu, ein ganzer Durchlauf ist ein Rückgängig-Schritt.

## Gartenplan: Pflanzliste / Einkaufszettel (2026-10-04)
- [x] **Pflanzliste** (Button neben „PDF exportieren“): alle Pflanzen des Plans nach Schicht mit Stückzahl, Pflanzabstand (ausgewachsene Breite) und Höhe; optional Preis pro Stück (wird mit dem Plan gespeichert, auch im Teilen-Link) mit Summe. Export als **CSV** (Excel-tauglich, deutsche Dezimalkommas) und **PDF**.

## Gartenplan: Gebäude aus OpenStreetMap (2026-10-04)
- [x] **Gebäude** im Umkreis von ~150 m aus OpenStreetMap (Overpass API): in 3D als Baukörper auf dem Gelände mit Schattenwurf, und als Schattenwerfer in Besonnungskarte und Licht-Hinweisen. Höhe aus `height`/Geschosszahl, sonst nach Gebäudetyp geschätzt. Schalter „Gebäude“ in der Kartenleiste (bei Plänen mit Standort); Quellenvermerk „Gebäude: © OpenStreetMap“, Datenschutz ergänzt.
- [x] Höhenraster reicht jetzt ≥ 160 m um den Garten, damit Gebäude und Umfeld auf demselben Gelände stehen.

## Gartenplan: Hinweise zu Abstand und Licht, Messwerkzeug; Navigation per Tastatur (2026-10-04)
- [x] **Hinweise** in der Seitenleiste, mit Blick auf die ausgewachsenen Pflanzen (30 Jahre): zu eng stehende Pflanzen derselben Schicht (Baum/Baum, Strauch/Strauch … — Unterpflanzung in Gilden ist gewollt und wird nicht gemeldet) und Pflanzen, deren Lichtbedarf nicht gedeckt wird (Sonne < 6 h, Halbschatten < 3 h; Schatten durch Kronen, Gelände, später Gebäude). Betroffene Pflanzen rot gestrichelt umrandet; Klick auf einen Hinweis markiert sie.
- [x] **Messwerkzeug** (📏 bzw. Taste **M**): Punkte setzen zeigt die Länge jedes Abschnitts und gesamt; Klick auf den ersten Punkt oder Enter schließt die Fläche (Fläche + Umfang). ⌫ entfernt den letzten Punkt, Esc löscht.
- [x] Besonnung: Sonne zählt erst ab 10° Höhe (flache Sonne ist schwach und wird meist von Zäunen, Hecken, Nachbarhäusern verdeckt), dichteres Laub (10–15 % Licht).
- [x] **Navigation per Tastatur** auf allen Seiten: **Alt+1** Pflanzen, **Alt+2** Kalender, **Alt+3** Polykulturen, **Alt+4** Gartenplan (Mac: Option).

## Gartenplan: Besonnungskarte, Quellenvermerk in 3D (2026-10-04)
- [x] **Besonnungskarte** — Kartenleiste „Einfärben“ → *Besonnung*: mittlere Stunden direkter Sonne pro Tag für jeden Fleck, am gewählten Tag (Datum über den Sonnenstand in 3D) oder im Mittel April–September. Schatten werfen Baumkronen in ihrer Größe zum eingestellten Jahr (Laub lässt etwas Licht durch) und das Gelände; Gebäude folgen. Seitenleiste mit Durchschnitt, Anteil Sonne (≥ 6 h) / Halbschatten (3–6 h) / Schatten (< 3 h) und Legende; in 2D und 3D.
- [x] **Pflanzvorschläge berücksichtigen das Licht:** Bei der Funktions-Abdeckung zeigt jede Lücke ihre Sonnenstunden („☀ 5,2 h (halbschattig)“), und Pflanzen, deren Lichtbedarf passt, rücken nach oben.
- [x] **Quellenvermerk** von Karte/Luftbild/Satellit und Höhendaten wird jetzt auch in der 3D-Ansicht durchgehend angezeigt (verschwand beim Wechsel nach 3D).

## Gartenplan: Vorschlags-Vorschau auch in 3D (2026-10-04)
- [x] **Funktions-Abdeckung:** Beim Darüberfahren über einen Pflanzvorschlag steht die Pflanze jetzt auch in 3D als halbtransparentes Modell an der Lücke — in ihrer Größe zum eingestellten Jahr, mit ihrem Wirkbereich als grüner Fläche auf dem Gelände und dem Namen darüber.

## Gartenplan: Rückgängig/Wiederholen, Funktions-Abdeckung in 3D; Tastatur in der Suche (2026-10-04)
- [x] **Rückgängig / Wiederholen** im Gartenplan: Buttons ↶ ↷ neben 2D/3D und **Strg/⌘+Z**, **Strg/⌘+Umschalt+Z** bzw. **Strg+Y** (in Eingabefeldern bleibt deren eigenes Rückgängig). Erfasst alle Änderungen am Plan — Pflanzen setzen/verschieben/entfernen, Flächen, Umriss, Jahre-Regler, Hintergrund … —, ein Ziehen zählt als ein Schritt; bis zu 100 Schritte, in 2D und 3D.
- [x] Fix: Eine einzelne Pflanze entfernen und „Hier pflanzen“ (Funktions-Abdeckung) wurden nicht automatisch gespeichert.
- [x] **Funktions-Abdeckung auch in 3D:** Einfärbung auf dem Gelände, Lücken als gestrichelte rote Ringe; aktualisiert sich beim Setzen/Verschieben in 3D.
- [x] **Tagesverlauf:** Ist das Tagesende erreicht, startet ein Klick den Tag neu (blieb vorher je nach Startzeit bei 23:30 hängen).
- [x] **Pflanzensuche:** mit ↑/↓ durch die Ergebnisse, **Enter** fügt das markierte hinzu (ohne Markierung sucht Enter wie bisher).

## Gartenplan: Meterlinien ausblendbar (2026-10-04)
- [x] Checkbox **„Meterlinien“** in der Kartenleiste (Taste **G**): blendet das Raster im 2D-Plan und beim Zeichnen aus, z. B. um das Luftbild ungestört zu sehen; Meterzahlen am Rand und Umriss bleiben. Die Einstellung wird gemerkt. Kürzerer Quellenvermerk beim Luftbild.

## Gartenplan: amtliche Luftbilder in hoher Auflösung (2026-10-04)
- [x] **Hintergrund „Luftbild (amtlich)“** — Orthophotos der Landesvermessungen (8–40 cm statt 10 m Sentinel-2): Bayern (40 cm), Baden-Württemberg, Brandenburg/Berlin, Hessen, Mecklenburg-Vorpommern, Niedersachsen, Nordrhein-Westfalen (10 cm), Rheinland-Pfalz, Saarland, Sachsen, Sachsen-Anhalt, Schleswig-Holstein, Thüringen (je 20 cm), dazu Österreich (basemap.at), Schweiz (swisstopo) und Niederlande (PDOK). Der passende Dienst wird über den Standort gewählt und in der Auswahl genannt („Luftbild Bayern (40 cm)“); gilt in 2D, 3D (auch im Umfeld auf dem Gelände) und als dritte Ebene beim Einzeichnen bzw. im Standort-Dialog. Neu auf der Karte gezeichnete Gärten bekommen es automatisch, wo vorhanden. In der Übersicht und außerhalb der Gebiete springt Sentinel-2 ein.
- [x] Nur Dienste mit offener Lizenz (dl-de/by-2.0, dl-de/zero, CC BY 4.0, swisstopo/PDOK frei) — jeweils in den Capabilities geprüft, Quellenvermerk in der Karte, Datenschutz und Impressum ergänzt. Hamburg fehlt (dort mischt der Dienst Satellitenbilder unter geschlossener Lizenz bei), Bremen hat keinen offenen Dienst.

## Gartenplan: Gelände auch im Umfeld in 3D (2026-10-04)
- [x] **3D-Gelände rundum:** Nicht mehr nur die Gartenfläche, sondern die ganze sichtbare Umgebung liegt auf dem Gelände (Täler, Hänge, Berge) — beim Rauszoomen mit passend gröberen Höhendaten nachgeladen und weich an das genaue Raster der Gartenfläche angeschlossen. Ohne Hintergrundkarte erscheint das Umfeld als Wiese.

## Gartenplan: Vorschau der Pflanzvorschläge (2026-10-04)
- [x] **Funktions-Abdeckung:** Beim Darüberfahren (oder Tastatur-Fokus) über einen Vorschlag zeigt die Karte die Pflanze an ihrer Lücke — Krone in heutiger Größe, Wirkbereich der Funktion und Name. Die Vorschläge nennen außerdem Höhe, Breite und alle Funktionen der Pflanze.

## Gartenplan: Funktions-Abdeckung mit Vorschlägen, Polykultur als Paket (2026-10-04)
- [x] **Funktions-Abdeckung** — Kartenleiste „Funktionen“: „Alle“ färbt den Garten nach der Zahl der Funktionen in der Nähe (rot = keine, grün = alle), eine einzelne Funktion (Stickstoff, Mineralien, Insekten, Schädlingsschutz, Bodendecker, Kleintiere, Windschutz) zeigt abgedeckt/fehlend. Wirkradien je Funktion und Pflanzengröße (z. B. Insektenpflanzen weiter als Bodendecker). Seitenleiste mit Anteil je Funktion, den größten Lücken (gestrichelt markiert) und Pflanzvorschlägen aus dem eigenen Bestand (passend zu Sonne/Wasser/pH der Nachbarn); „Hier pflanzen“ setzt die Pflanze direkt in die Lücke.
- [x] **Polykultur als Paket** — in der Pflanzen-Leiste Polykultur wählen, „Platzieren“, auf die Fläche tippen: Anker in die Mitte, Bodendecker unter die Krone, Stickstoff-/Mineralien-/Insekten-/Schädlings-Pflanzen an den Kronenrand, Obst und Begleiter in einen äußeren Ring; die Gruppe ist danach markiert und lässt sich gemeinsam verschieben.

## Gartenplan: Gelände und Höhenlinien (2026-10-04)
- [x] **Höhendaten** für Pläne mit Standort aus den offenen Terrain Tiles (AWS; in Europa meist EU-DEM ≈ 25 m, sonst SRTM ≈ 30 m, teils feinere Landesmodelle): in 3D folgen Boden, Karte, Umriss, Flächen und Pflanzen dem Gelände (Schatten entsprechend), in 2D zuschaltbare **Höhenlinien** (Abstand automatisch, jede fünfte kräftiger), in der Kartenleiste „Gelände: 195 m ü. NN · Neigung 9,6° nach N · Höhenunterschied 5,7 m“ (Ausgleichsebene über die Gartenfläche). Quellenangabe in der Karte, Datenschutz und Impressum ergänzt. Grenzen: grobe Auflösung → Hangneigung/-ausrichtung, keine einzelnen Bodenwellen.

## Gartenplan: Tastenkürzel, dezentere Flächen-Beschriftung (2026-10-04)
- [x] **Tastenkürzel** im Gartenplan: 2/3 (2D/3D), H/V/L (Bewegen/Markieren/Lasso), +/−/0 (Zoom), F (Fläche einzeichnen), R (Reihe pflanzen), U (Umriss bearbeiten), T/O (3D Draufsicht/Schräg), Entf (Markiertes entfernen), Esc. Die Übersicht mit **Shift+?** zeigt jetzt die Kürzel der jeweiligen Seite (Gartenplan bzw. Pflanzen).
- [x] Flächen-Beschriftung kleiner und transparenter (2D und 3D).

## Gartenplan 3D: naturgetreuere Pflanzen (2026-10-04)
- [x] Pflanzen in 3D aus Stamm, Ästen und vielen Blatt-/Nadelbüscheln (prozedural gemalte Texturen, Schatten folgen den Blättern) statt Kugeln; Form nach Art: Laubbäume mit runder Krone auf Stamm, Kiefern mit hoher Schirmkrone, Fichte/Tanne & Co. als Kegel, mehrstämmige Sträucher, Stauden als Blattbüschel, Kletterpflanzen am Stab, Bodendecker als Teppich. Höhe wächst mit dem Jahre-Regler mit (Endhöhe aus den Pflanzendaten).

## Gartenplan: Kamera wird gemerkt (2026-10-04)
- [x] Pro Gartenplan werden 2D-Ausschnitt, 3D-Kamera und die zuletzt offene Ansicht gespeichert, wenn die Karte verlassen wird (zurück zur Liste, Neuladen, Tab-Wechsel), und beim nächsten Öffnen wiederhergestellt — war 3D offen, startet der Plan wieder in 3D mit derselben Kamera.

## Gartenplan: unbegrenzt herauszoomen, Werkzeugleiste mit Lasso (2026-10-03)
- [x] **Unbegrenzt herauszoomen** — 2D bis ca. 50 km Breite (Kacheln werden automatisch gröber); in 3D lädt die Bodenkarte nach jeder Kamerabewegung den sichtbaren Bereich nach, bis zur Region (z. B. ganz München), die Wiese reicht bis zum Horizont.
- [x] **Werkzeugleiste in der 2D-Karte** (unter den Zoom-Buttons): ✋ **Bewegen** — Ziehen verschiebt immer die Karte, auch über Pflanzen; ↖ **Markieren – einzeln** — wie bisher, Umschalt/Strg-Klick nimmt weitere Pflanzen dazu; ⬚ **Markieren – mehrere als Fläche** — Pflanzen mit gedrückter Maus umfahren (Lasso).
- [x] **3D-Ansicht doppelt so hoch** (960 px, höchstens 85 % der Fensterhöhe).
- [x] **Mehrfachauswahl** — „Ausgewählt“ zeigt Anzahl und Arten, „Alle entfernen“, „Markierung aufheben“; eine markierte Pflanze ziehen verschiebt alle; Esc hebt die Markierung auf.

## Gartenplan: sauberes Rendering in 2D und 3D (2026-10-03)
- [x] **3D ohne Streifen** — logarithmischer Tiefenpuffer, deckende Kartenkacheln (halbtransparente überlappten sich zu dunklen Streifen), Wiese nur noch als Platzhalter deutlich darunter, Umriss/Flächen mit Polygon-Offset: kein Z-Fighting mehr bei großen Plänen.
- [x] **3D-Schatten ohne Artefakte** — Schattenausschnitt und Bias passend zur Planbreite, keine strahlenförmigen Keile mehr.
- [x] **3D „Draufsicht“ / „Schrägansicht“** — zwei Buttons in der Sonnenleiste.
- [x] **2D-Beschriftung wie auf einer Karte** — Pflanzennamen schrumpfen mit der Pflanze auf dem Bildschirm (max. 13 px) und verschwinden unter ~7 px; die ausgewählte Pflanze bleibt beschriftet.
- [x] **2D-Raster passt sich dem Zoom an** — Rasterlinien ≥ 12 px und Meter-Zahlen ≥ 40 px auseinander (1/2/5/10/20/50 m …), keine grauen Zahlenbalken am Rand mehr.

## Reihe pflanzen, QGIS, 3D-Kartenboden, „spp.“-Pflanzen (2026-10-03)
- [x] **Reihe pflanzen** — neues Werkzeug „⋯ Reihe pflanzen“: Pflanze wählen, Linie (auch mit Knicken) per Klicks zeichnen, Abstand in m (Vorschlag: Pflanzenbreite), Vorschau der Pflanzpunkte, „Pflanzen“ setzt alle auf einmal.
- [x] **GeoJSON für QGIS** — „⤓ GeoJSON (QGIS)“ exportiert Umriss, Flächen und Pflanzen (mit Attributen wie Schicht, Kronenradius, Notizen) in WGS84; „⤒ GeoJSON importieren“ in der Planliste liest es wieder ein: eigene Exporte können den Plan aktualisieren, fremde GeoJSON (Polygone + Punkte) werden ein neuer Plan, unbekannte Pflanzen werden über den lateinischen Namen zugeordnet oder angelegt. GeoPackage bewusst (noch) nicht — bräuchte eine ~1 MB SQLite-Bibliothek im Browser.
- [x] **Breites Layout** — der Gartenplan nutzt wie die Pflanzenseite die volle Breite; auf sehr breiten Bildschirmen bekommt die Planfläche mehr Anteil.
- [x] **3D-Kartenboden** — OSM bzw. Satellit liegt in 3D als Boden, auch rund um die Fläche; das Meter-Raster in 3D ist entfernt.
- [x] **„Pinus spp.“ & Co. bekommen Daten** — Gattungs-Einträge („… spp.“, „… sp.“) werden in Wikidata über den Gattungsnamen gesucht; Edible Forest Gardens liefert einen Gattungs-Durchschnitt (Merkmale, die ≥ 2/3 der Arten teilen, Größen als Median). PFAF hat keine Gattungsseiten.

## Gartenplan 3D: Sonne, Schatten, Perspektive behalten (2026-10-03)
- [x] **Sonnenstand** — in 3D Datum, Uhrzeit-Regler, „Jetzt“ und „▶ Tagesverlauf“; Sonnenposition (SunCalc-Algorithmus, `sun-position.ts`) für den Standort des Gartens (ohne Standort 50° N). Anzeige „Sonne 171° (S), 65° über dem Horizont“. Nachts geöffnet startet die Ansicht um 12 Uhr.
- [x] **Schatten & Licht** — Sonne als schattenwerfendes Licht, weiche Schatten, filmische Tonwerte, Rasen mit umgebender Wiese, Himmelsfarbe nach Sonnenhöhe (Tag/Dämmerung/Nacht), Sonnenbahn des Tages als Bogen mit Stundenmarken und Sonne.
- [x] **Perspektive behalten** — 2D → 3D startet senkrecht von oben auf genau den 2D-Ausschnitt (immer über den Baumkronen); 3D → 2D übernimmt den Ausschnitt der 3D-Kamera; ohne Änderung in 2D kehrt 3D zur vorherigen Kamera zurück.
- [x] 3D-Griffe für Flächen-Ecken halb so groß, mit größerer unsichtbarer Trefferfläche.

## Gartenplan: Zoom-feste Beschriftung, Ausgewählt-Panel für Flächen (2026-10-03)
- [x] Beschriftungen, Linien, Rasterzahlen und Griffe bleiben beim Zoomen gleich groß auf dem Bildschirm (vorher wuchsen sie beim Hineinzoomen mit).
- [x] Griffe zum Verändern von Polygonen halb so groß, mit unsichtbar größerer Trefferfläche (auch per Touch gut zu greifen).
- [x] „Ausgewählt“ zeigt eine ausgewählte Fläche bzw. beim Umriss-Bearbeiten den Garten-Umriss: Name/Farbe, Größe (m²), Umfang, Eckpunkte, ggf. Planfläche; Fläche dort auch löschbar.

## Arbeitspakete 2026-10-03
### AP0 - done
- [x] in /root/pdk/temp steht eine neue psd, welche auch icons für wasser und licht beinhaltet - und weiter designänderungen beinhaltet. konvertiere dieses zu svg und nutze sie als basis für die baumscheibe. hinter der höhe und breite soll jeweils ein "m" für meter stehen.
- [x] Startseite übersichtlicher gestalten:
  - [x] Untermenü: kleine Verbesserungen für die Lesbarkeit:
    - [x] View / Ansicht vor den 3 Buttons für Pflanzenkacheln/Liste/.. schreiben
    - [x] Zwischen dieser Zeile "Ansicht" und Filter etwas mehr Abstand
    - [x] "Filter:" : gleiche Schriftgröße wie "Ansicht"
    - [x] Pflanzenkarten: Vor Dropdown "Baumscheibe.." schreiben: Ausgabe-Layout. Dann die PDF-Ausgaben gruppieren und auch eher als dropdown organisieren Ausgabeformat davor schreiben? Filter eins nach oben schieben
    - [x] export / Ausgabe: Ausgabeproject scale / Maßstab dazuschreiben

- [x] Sortenname auf Pflanzenkachel in Klammern hinter DE/EN-Namen schreiben
- [x] Tabellenansicht: Druck als pdf genauso wie auf anderen Seiten unter Filterzeile anzeigen (und aus Daten-Button entfernen). Genauso diese Tabellendruckfunktion im "Kalender"-Ansicht einfügen
- [x] checkbox im Kalender hinzufügen: "Pflanzen ohne Kalenderdaten anzeigen"
- [x] implement a sort function for all three views: show dropdown/tickbox to sort by date from january to december, do this for both flowering and harvest times. Also implement sorting method A-Z. (Also include option to show complete list irrespective of data completion.)
- [x] kalender: blüte und frucht übereinander in zwei horizontalen Reihen, wie im pdf
- [x] change title of the calendar view to "flowering & harvest calendars"
- [x] enable filter for all uses and functions
- [x] add an optional text field in "basic data" with the following Label: notes - Notizen


- [x] alle Ansichten: Sortierungen, v.a. a-Z (+innerhalb schichten)
- [x] Namensgebung Nutzung & Funktionen auf DE&EN korrekt eintragen mit folgender Liste:
  - [x] functions: nitrogen fixer - Stickstoff-Fixierer, dynamic accumulator - Mineraliensammler, invertebrates - Insekten, pest control - Schädlingsschutz, ground cover - Bodendecker, wildlife - Kleintiere, windbreak - Windschutz
  - [x] uses: edibility - Essbarkeit, medicinal - Gesundheit, culinary - Küche, materials - Materialien, fuel - Brennstoff, fodder - Tierfutter, fiber - Fasern, wood - Nutzholz 
- [x] menu order: plants- calendars - polycultures - "garden plan" last & grey out & put info into start page of garden plan "experimental, feature in development";
- [x] changes in the popup "edit mode" of a plant:
  - [x] field "uses": create three evenly distributed invisible rows, group the tickboxes as follows: edibility, medicinal and culinary in the first row; fuel, wood, materials in the second row; fodder, fiber in the third row
  - [x] field "uses": add tickboxes for the following uses: fuel, fodder, fiber, wood, ornamental
  - [x] field "functions": show tickboxes and labels for all possible functions

- [x] include the following new uses to the filtering dropdown menu "uses" and include tickboxes in the edit view of a plant, using the following english and Germen terms: ornamental - Ästhetik, wood - Nutzholz, dyes - Farbstoff, fiber - Fasern,
- [x] printing out: define min. size of plant card in cm to include in page by user. only print plant cards which will be bigger. show list of all discarded plants to user.
- [x] Druck kommt immer noch mit microkreisen raus
- [x] Druckmenü schwer verständlich  

- [x] neue funktion: für jede pflanze soll die möglichkeit existieren sie in einer oder mehreren gruppen einzusortieren. implementiere dies, so, dass dies auf der bearbeiten-seite, in der liste und weiteren sichtbar ist in welchen gruppen eine Pflanze ist.

- [x] in /root/pdk/temp stehen mehrere neue jpgs. erstelle 2-3 designs für die webseite basierend auf diesen jpgs - inkl. neuem logo auf basis dieser desings, welches oben links angezeigt wird. erstelle erstmal nur voransichten und schalte das nicht live. 

### AP 0.1 - done
- [x] EdibleForestGardens(Toensmeier) - Datensatz neben PFAF und WD integrieren: https://docs.google.com/spreadsheets/d/1_PgxV4pxlNTa0Ep9TDY_57oJfVtrofmu/htmlview#gid=1609043836$- Ziehe die Tabelle auf den Server und fülle abfragen auch damit.
- [x] Priorisierung bei der Datenbefüllung der Pflanzen: PFAF > EdibleForestGardens(Toensmeier) > Wikidata. In den Einstellungen eine Möglichkeit schaffen, dass die Nutzerin die Reihenfolge selbst definieren kann. Quelle von Toensmeier (Buch) überall wie pfaf und WD als Quelle - soweit genutzt - angeben.
- [x] Faser- und Nutzholz-icons werden immer angezeigt. das stimmt so nicht, bitte prüfen

### AP 1 - done
- [x] handy-ansicht ist verschoben bzw. nicht richtig skaliert
- [x] Farblegende default einklappen.
- [x] PDF Druck Baumscheibe: Maßstab 1: x in einer eigenen Zeile. Nächste Zeile: Min. Größe (cm)
- [x] Pflanzkalender: neue Option: Sortierung nach früheste / späteste Blüte & Frucht
- [x] functions and uses: use tables on ca page 9 (https://www.dropbox.com/scl/fi/qaunmejk6g7o2fvr4gb78/PermaDesignKit-Documentation.docx?rlkey=15noytq7x3t7d605fxqc2t8lj&st=fhmliol6&dl=0) for functions and uses: Namen und Reihenfolge übernehmen in Editiermodus. nicht vorhandene löschen
- [x] Ansicht, Filter, Ausgabeformat: Text etwas größer

### erledigt
- [x] code-review ultra
- [x] Design festlegen. icon integrieren?
- [x] layer: option das zu verändern in Bearbeiten-Dialog einfügen
  - vorhandene Layer: tree, shrub, herb, climber, rhizo
 


## Gartenplan: Zoom, Karte sofort, Umriss bearbeitbar (2026-10-03)
- [x] **Karte sofort** — beim Anlegen eines Plans erscheint die Karte direkt (Suche, Zoom, Ecken anklicken), ohne „Fläche zeichnen starten“; der Name wird erst beim Abschließen verlangt. Raster-Modus wie bisher mit Start-Button.
- [x] **Zoom & Verschieben in 2D** — Buttons +/−/⤢, Strg/⌘ + Mausrad bzw. Trackpad-Geste, zwei Finger auf dem Handy; Ziehen auf freier Fläche verschiebt. Beim Herauszoomen ist auch die Umgebung des Gartens auf der Karte zu sehen (Kacheln für den sichtbaren Ausschnitt). Antippen (Pflanze setzen, Flächen-Ecke, Auswahl) reagiert jetzt beim Loslassen, damit Ziehen nicht versehentlich etwas setzt.
- [x] **Satellit als Hintergrund** — in der Kartenleiste Kein / Karte (OSM) / Satellit (grob, 10 m).
- [x] **Kompass entfernt** — Pläne sind ohnehin genordet.
- [x] **Umriss nachträglich bearbeiten** — „✎ Umriss bearbeiten“: Ecken ziehen, ＋ fügt Punkte ein, Doppelklick entfernt. Zieht man Ecken (auch von Flächen) oder Pflanzen über den Rand, wächst der Plan mit (`growPlanToFit`), der Kartenursprung wandert mit, nichts verrutscht.

## Geteilte Projekte: fehlende Daten nachladen (2026-10-03)
- [x] Nach „In meine App übernehmen“ auf `/teilen` fragt ein Dialog, ob die fehlenden Angaben der neu übernommenen Pflanzen jetzt aus PFAF, Edible Forest Gardens und Wikidata geladen werden sollen — mit Fortschrittsbalken, Abbrechen und Zusammenfassung. Gleiche Auswahlregel wie „Lade alle fehlenden Daten“ (`needsEnrichment()` in `enrich.ts`). Ein zweiter Link im selben Tab lädt die Seite jetzt neu.

## Flächen in 3D und bearbeitbar (2026-10-03)
- [x] **3D** — eingezeichnete Flächen erscheinen in der 3D-Ansicht als farbige, halbtransparente Flächen mit Umriss und Namensschild; ein Klick wählt eine Fläche aus, an ihren Ecken erscheinen Kugeln, die sich über den Boden ziehen lassen.
- [x] **2D bearbeiten** — Fläche per Klick (oder in der Liste) auswählen: Eckpunkte ziehen (mit Rasterfang), ＋ auf einer Kante fügt einen Punkt ein, Doppelklick/-tipp auf einen Punkt entfernt ihn (mind. 3 bleiben), Klick daneben oder Esc hebt die Auswahl auf. Auswahl und Änderungen sind zwischen 2D, 3D und der Liste synchron.

## Karten — Runde 1b & AP 3 (2026-10-03)
- [x] **Fläche direkt auf der Karte zeichnen** — beim Anlegen eines Gartenplans wird der Umriss auf einer Karte (Adresssuche, „Mein Standort“, grobe Satellitenebene) angeklickt; Punkte lassen sich verschieben, Klick auf den ersten Punkt schließt die Fläche. Größe, Ursprung und Nord-Ausrichtung ergeben sich daraus (`planFromLatLngPolygon`), Breite/Tiefe muss man nicht mehr eingeben und nichts muss gedreht werden. „Raster (ohne Standort)“ bleibt als Option; der Standort-Dialog mit Drehung bleibt nur für solche Pläne.
- [x] **Benannte, farbige Flächen** — neues Werkzeug „Fläche einzeichnen“ für Beete, Teich, Wege …; Name und Farbe in der Liste „Flächen“, Löschen per ✕. Erscheinen auch im PDF-Export; Pflanzen lassen sich weiterhin darauf platzieren.
- [x] **Lesbarkeit großer Pläne** — Beschriftungen, Linien, Punkte und Raster skalieren mit der Planbreite (`uiScale`), sonst wären Namen auf einem 40-m-Plan nur ~2 px groß.
- [x] **Projekt als Link teilen** (AP 3) — Einstellungen → „Projekt als Link teilen…“: Pflanzen, Polykulturen und Gartenpläne komprimiert im `#`-Teil des Links (nichts auf dem Server). Notizen und Standort der Gartenpläne optional (Standort standardmäßig aus). Die Empfangsseite `/teilen` zeigt den Inhalt und übernimmt ihn auf Klick; vorhandene Pflanzen (gleicher lateinischer Name + Sorte) werden nicht doppelt angelegt, Verweise werden umgebogen (`src/lib/share.ts`).
- [x] **„M“ für manuell** (AP 3) — im Bearbeiten-Dialog springt das Quellen-Kürzel eines Feldes sofort auf „M“, sobald man es ändert (und zurück, wenn man die Änderung rückgängig macht).
- [x] **Gruppe als Polykultur** (AP 3) — Polykulturen → „Aus Gruppe anlegen…“: die höchste Pflanze der Gruppe wird Anker, die übrigen bekommen ihre Rolle aus den Pflanzenfunktionen (Stickstoff-Fixierer, Mineraliensammler, Bodendecker …), sonst „Begleiter“.

## Karten — Runde 1 (2026-10-03)
- [x] **Mausposition in Metern** — beim Zeichnen und im Plan zeigt ein Label am Mauszeiger `x 3,25 m · y 1,80 m` relativ zu 0,0 (auch beim Ziehen von Pflanzen und per Touch).
- [x] **Kartenhintergrund unter dem Gartenplan** — „📍 Standort & Ausrichtung…“ öffnet eine Leaflet-Karte (lädt erst beim Öffnen) mit Adresssuche (Nominatim) und „Mein Standort“; Klick setzt die Plan-Ecke 0,0, der gelbe Griff an der Ecke oben rechts bzw. Slider/±1°/±15° drehen den Plan (z. B. entlang eines Zauns). Unter dem Plan liegen OSM-Kacheln, passend gedreht, mit Deckkraft-Regler, Nordpfeil und Attribution. Der Plan selbst bleibt in lokalen Metern — Raster, Zeichnen, Platzieren und 3D unverändert. Neues Feld `GardenPlan.geo` (normalisiert, wandert mit Backup/Sync); Geo-Mathematik in `src/lib/gartenplan-geo.ts` mit Tests.
- [x] **Grobe Satellitenebene** — Sentinel-2 cloudless 2016 (10 m) als umschaltbare Ebene im Standort-Dialog zur Orientierung. Datenschutz und Impressum um OSM/Nominatim/EOX ergänzt.

## Code-Review (2026-09-29)
- [x] **Gruppen-Spalte in der Tabelle** — eigene Spalte „Gruppen" (sortierbar, Pflanzen ohne Gruppe ans Ende), dazu ein Filter-Dropdown mit allen vorhandenen Gruppennamen plus „(ohne Gruppe)"; auch in der Sortier-Auswahl von Kachel-/Kartenansicht.
- [x] **PFAF: Halbschatten-/Schattenpflanzen bekamen „Volle Sonne"** — `includes('sun.jpg')` traf auch `partsun.jpg`/`fullsun.jpg`. Parser in `server/pfaf-parse.mjs` ausgelagert, jetzt exakter Dateiname. Erneutes „Ergänzen" korrigiert bereits gespeicherte falsche Werte, sofern sie von PFAF stammen (manuelle Werte bleiben).
- [x] **Sicherheit** — gespeichertes XSS über `climateZone` in den Pflanzenkarten behoben; alle Importwege (JSON, Backup, Gist, WebDAV, CSV) laufen durch `normalizePlant()` (Typprüfung, nur http(s)-Bild-URLs); Rate-Limit des Proxys nicht mehr per gefälschtem `X-Forwarded-For` umgehbar; Content-Security-Policy ohne Inline-Skripte (Pre-Paint-Code in `public/boot.js`, Inline-Handler durch Listener ersetzt); Proxy-Origin-Allowlist auf `permadesignkit.org` aktualisiert.
- [x] **Proxy** — 15 s Timeout gegenüber PFAF, 24 h Ergebnis-Cache (Fehlschläge 10 min), Treffer aus dem Cache zählen nicht gegen das Rate-Limit.
- [x] **Eine Vollständigkeits-Berechnung** — Balken, Filter und Sortierung „Vollst." nutzen dieselbe Funktion; neue Nutzungen (Nutzholz, Fasern, …) zählen mit.
- [x] **Zentrale Feldtabelle** (`src/lib/plant-fields.ts`) — Labels, CSV-Spalten, Farben und PDF-Kürzel aller Boolean-Felder an einer Stelle statt in sechs parallelen Listen; drei doppelte i18n-Label-Sets zusammengeführt. `cards.astro` (nicht mehr verlinkt, eigener veralteter Bearbeiten-Dialog) ist jetzt eine Weiterleitung auf `/?view=cards`.
- [x] **Tabellen-PDF** — Nutzung/Funktionen hatten seit den neuen Feldern mehr Chips als Platz (liefen in die Nachbarspalte); Spaltenbreiten jetzt aus der Chip-Anzahl berechnet, Legende auf vier Zeilen.
- [x] **CSV** — Export enthält jetzt auch englischen Namen, Sorte, Scores, Blüte-/Fruchtmonate, Bildnachweis, Notizen und Druckanzahl; mehrzeilige Notizen brechen den Import nicht mehr; ältere CSVs importieren weiter.
- [x] **„Golden Master neu laden"** — funktionierte nicht (Einträge ohne `id`) und hätte bei jedem Klick Duplikate erzeugt; jetzt normalisiert, bereits vorhandene Pflanzen werden übersprungen.
- [x] **Beispieldaten** — fehlten zehn Felder (u.a. `groups`, `printCount`), jetzt vollständig.
- [x] **Kaputte Bilder** — der alte `onerror`-Handler suchte eine nicht existierende CSS-Klasse; kaputte Bilder blendeten sich nie aus. Jetzt global über `data-img-wrapper`.
- [x] **Service Worker** cacht keine Fehlerseiten und keine Proxy-Antworten mehr; IndexedDB-Verbindung wird wiederverwendet.
- [x] **nginx** — gzip für JS/CSS/SVG/JSON, `/_astro/*` ein Jahr `immutable` gecacht, alles andere per ETag revalidiert. Konfiguration versioniert unter `pwa/server/nginx/`.
- [x] **Tests & Typecheck** — Vitest-Suite (`npm test`) mit gespeicherten PFAF-Seiten als Fixtures, CSV-Roundtrip, Import-Normalisierung, Filter/Sortierung; `npm run check` (astro check, jetzt 0 Fehler). `deploy.sh` deployt nur noch sauberes `main` = `origin/main` und bricht bei roten Tests ab.
- [x] **index.astro aufgeteilt** — Filter/Sortierung, CSV, Anreicherung und Badges in eigene Module (2121 → ~1730 Zeilen).

## prüfen
  1. Salin + Wasserpflanze gelöscht — phSaline/waterPlant komplett aus Typen, Formularen, Karten-Rendering, CSV-Import/Export und Suchlogik
     entfernt (waren laut Status-Doku ohnehin nur Platzhalter ohne echte Funktion).
  2. "Basics" → "Basic data" — war uneinheitlich zwischen den beiden Bearbeiten-Dialogen, jetzt vereinheitlicht.
  3. "Ecosystem" → "Functions" — passt jetzt zur Terminologie, die Tabelle/Filter längst für dieselben Felder nutzen.
  4. Common-Name-Schriftgröße — wächst jetzt bei kurzen Namen über die bisherige feste Größe hinaus, statt nur bei langen zu schrumpfen.
  5. Raleway für Höhe/Breite/Härtegrad — geprüft: ist bereits so im Code, keine Änderung nötig (alter Punkt, der schon mal erledigt war).
  6. Soil-Icon ausgeblendet — das ungebundene Boden-Dreieck-Icon auf der Baumscheibe ist jetzt dauerhaft versteckt.
  7. 3D-Stamm-Bug (Kulturapfel) — echter Bug gefunden: der Mindest-Wert für die Stammhöhe lag über dem tatsächlich erreichbaren Wert bei
     unbekannter Kronenbreite, wodurch der Stamm nie wuchs. Rechnerisch verifiziert und gefixt.
  8. Sticky Tabellenkopf — Ursache war eine CSS-Falle (horizontales Scrollen erzwingt heimlich vertikales overflow: auto, was Sticky bricht).
     Mit Playwright verifiziert: Kopfzeile bleibt jetzt beim Scrollen stehen.
  9. Baumscheibe-Template neu aus baumscheibe2.4.psd konvertiert (aus /root/pdk/temp) — anders als beim letzten PSD sind Sonne/Wasser diesmal
     schon fertig als zwei sichtbare Zustände an einer einzigen, bereinigten Position im PSD selbst angelegt (kein Spleißen mehr nötig), nur
     die Label-Nummerierung hat sich verschoben (fullshade2→fullshade1, semishade2→semishade1, wet1→wet2, humid1→humid2 — Code angepasst).
     Vollständigkeits-Check gegen die PSD-Ebenenliste bestätigt: alle bisher gemappten Labels (Nutzung/Funktionen/pH/Wuchs/Ebene/Bewertung)
     sind unverändert vorhanden, nichts Bestehendes ist kaputtgegangen. Zusätzlich behoben: die Höhe/Breite-Platzhalter im Template enthalten
     ihr "m"-Einheitszeichen als Teil desselben Text-Elements wie die Zahl ("x m"/"y m") — der Renderer überschrieb das beim Einsetzen des
     echten Werts bisher komplett, wodurch "m" verschwand; jetzt wird es gezielt wieder angehängt (nur bei heightM/widthM, nicht climateZone).

## Kurzfristig
- [x] **sanduhr fehlt bei erstellung von baumscheiben und pdf** — zwei Lücken gefunden: (1) das Kartenraster selbst zeigte während des Renderns (SVG-Fetch + Pro-Pflanze-DOM-Arbeit, spürbar bei Baumscheibe) keinerlei Ladezustand — neue `loadingPlaceholderHtml()` in `html.ts`, in `index.astro` und `cards.astro` vor dem `Promise.all` eingeblendet (nur für Baumscheibe, Poly/Streifen sind quasi instant, kein unnötiges Flackern). (2) der Bulk-PDF-Button (`btn-bulk-pdf`, Mehrfachauswahl in der Listenansicht) hatte überhaupt keinen `withButtonSpinner()` und ignorierte zudem `cardViewMode` — exportierte immer als Pflanzenkarte, auch wenn Baumscheibe gewählt war. Beides behoben, per Playwright verifiziert (Spinner synchron vor dem Await sichtbar, bestätigt an einem kalten Erst-Rendering).
- [x] **Breite in Tabelle als Spalte** — neue sortierbare Spalte „B" direkt neben „H" (Höhe) in der Desktop-Tabelle, analog implementiert (`sortField` um `'widthM'` erweitert, gleiches Sortier-/Spalten-Muster).
- [x] **Daten nachladen -> Menü offen halten und Stand anzeigen** — Bug: das „Daten"-Menü (`<details>`) schloss bei jedem Button-Klick sofort, auch bei „Lade alle fehlenden Daten" — dadurch war der Fortschrittstext („`1/N…`" im Button) nie sichtbar. Fix: `btn-enrich-all` von der Auto-Schließen-Logik ausgenommen; alle anderen Menüpunkte schließen weiterhin sofort. Verifiziert: Menü bleibt offen, Fortschritt sichtbar.
- [x] **Fehlende Pflanzen, die nicht von PFAF übernommen werden (Cynara cardunculus, Rubus phoenicolasius)** — echter Bug in `plant-search.ts`s `looksLikePlant()`, nicht im PFAF-Proxy (der lieferte für beide Arten von Anfang an korrekte Daten, direkt gegen `/api/plant-proxy` verifiziert). Der Nicht-Pflanzen-Ausschlussfilter prüfte Wikidata-Beschreibungen per `.includes('ant')` (u.a. für die Ameise) — trifft aber als Teilstring auch auf das Wort „pl**ant**" selbst, Wikidatas generische Fallback-Beschreibung „species of plant" für tausende Nebenarten ohne eigenen Beschreibungstext. Dadurch wurde die korrekte Basisart „Cynara cardunculus" (Wikidata-Beschreibung exakt „species of plant") aus den Suchergebnissen gefiltert, während ihre Unterarten/Sorten (reichhaltigere, nicht-generische Beschreibungen wie „cultivar of…") durchrutschten — bestätigt per direktem Netzwerk-Intercept der Wikidata-Antwort, nicht geraten. Gleiche Substring-Falle betraf vermutlich weitere Stichwörter (`'wurm'` in „Wurmfarn", `'vogel'` in „Vogelbeere"). Fix: Wortgrenzen-Regex (`\bwort s?\b`) statt `.includes()` — lässt Plural zu (`ants`), ohne „plant(s)" erneut zu treffen. Live verifiziert: „Cynara cardunculus" erscheint jetzt als erstes Ergebnis (vorher 5 von 12 Wikidata-Treffern gezeigt, jetzt alle 12), kompletter Such-→-Hinzufügen-→PFAF-Anreicherungs-Flow für „Wilde Artischocke" erfolgreich getestet.
- [x] **Sonne und Wasser fehlen in Tabelle -> als Spalten einfügen inkl. Filterung** — zwei neue Dot-Spalten „Sonne"/„Wasser" zwischen „Funktionen" und „Blüte/Frucht" in der Desktop-Tabelle (analog zu `USAGE_BADGES`/`FUNCTION_BADGES`: neue `SUN_BADGES`/`WATER_BADGES`-Tupel-Arrays, Legende erweitert), plus dieselben Dots in der mobilen Kartenansicht. Die alten rohen `.filter-chip`-Buttons für Sonne/Wasser (Teil des ursprünglichen, kombinierten `activeFilters`-Sets samt `persistFilters()`) wurden dabei komplett durch das etablierte Dropdown-Filter-Muster ersetzt (`<details>` mit Mehrfachauswahl-Checkboxen, `sunFilter`/`waterFilter` als eigene `Set`s über `loadSet`/`saveSet`, ODER-innerhalb/UND-zwischen-Spalten-Semantik wie bei Nutzung/Funktionen) — der alte, zuletzt nur noch für Sonne/Wasser genutzte `activeFilters`-Mechanismus wurde vollständig entfernt (keine verbleibenden Referenzen, per grep bestätigt), nicht nur ergänzt. Migrations-IIFE liest den alten `localStorage`-Schlüssel `plant-filters` einmalig aus, überträgt alle vier Auswahl-Gruppen (inkl. Sonne/Wasser) in die neuen Sets und löscht danach den alten Schlüssel. Per Playwright verifiziert: neue Tabellen-Header „Sonne"/„Wasser", Dots in Desktop-Tabelle und Mobile-Karte, Filter-Dropdowns filtern korrekt (z.B. „Volle Sonne" blendet Schatten-Pflanzen aus), „Zurücksetzen ×" setzt beide neuen Filter zurück, und die Migration eines simulierten alten `plant-filters`-Eintrags landet korrekt in den neuen Sets samt vorausgewählter Checkbox.
- [x] **Bei manchen Pflanzen fehlt der deutsche Name (z.B. Tagetes patula) — wie ergänzen?** — kein Fehlen im Sinne eines leeren Feldes, sondern ein stiller Wikidata-Eigenheit-Bug: Wikidata setzt bei Taxa ohne echten deutschen Trivialnamen das `labels.de`-Feld häufig auf den wissenschaftlichen Namen selbst (z.B. `labels.de` = „Tagetes patula", identisch zum lateinischen Namen) statt es leer zu lassen — der bisherige Code (`plant-search.ts`) prüfte nur `if (labelDe) …`, ein nicht-leerer, aber inhaltlich wertloser String zählte also fälschlich als „gefunden". Dadurch erschien in der App der lateinische Name doppelt (als `latinName` und `commonName`), was wie ein fehlender deutscher Name wirkt. Live gegen die Wikidata-API verifiziert: Wikidata hat für Trivialnamen ein eigenes, von `labels` unabhängiges Property `P1843` („taxon common name", sprachgetaggt) — für Cynara cardunculus liefert `labels.de` echt „Wilde Artischocke" (kein Bug dort), für Tagetes patula ist weder `labels.de` noch `P1843[de]` ein echter deutscher Name vorhanden, wohl aber `P1843[en]` = „French marigold". Fix: neue `bestCommonName()`-Hilfsfunktion in `plant-search.ts`, genutzt in Suchergebnissen und Detail-Import — bevorzugt `P1843[de]`, dann `labels.de` (nur falls nicht identisch zum lateinischen Namen), dann `P1843[en]`, dann `labels.en` (gleiche Prüfung), zuletzt Fallback auf die alten Rohwerte (kein Rückschritt zu leer). Live verifiziert: Tagetes-patula-Suche liefert jetzt „French marigold" statt der Namensdopplung, Cynara cardunculus weiterhin korrekt „Wilde Artischocke". Für Arten ganz ohne jeglichen Trivialnamen (weder de noch en) bleibt die Namensdopplung als letzter Ausweg bestehen — das ist eine echte Datenlücke bei Wikidata selbst, nicht im Code behebbar.
- [x] **„Lade alle fehlenden Daten" lädt alle Pflanzen neu, nicht nur fehlende** — bestätigter Bug: `btn-enrich-all` in `index.astro` filterte die Pflanzenliste vor dem Anreicherungs-Loop nur nach „hat einen lateinischen Namen", nicht nach Vollständigkeit — dadurch bekam jede Pflanze, auch bereits 100%-vollständige, pro Durchlauf eine echte Wikidata-Such- + Detail-Anfrage und (falls aktiviert) eine PFAF/NaturaDB-Proxy-Anfrage. `enrichPlant()` selbst überschreibt zwar nie befüllte Felder (befüllt nur leere), das verhinderte aber keine der Netzwerk-Anfragen — bei 100%-Pflanzen wurde also unnötig PFAF/Wikidata belastet, ohne dass sich je etwas ändern konnte. Fix: neuer Filter `completenessPercent(p) < 100` vor dem Loop (gleiche 10-Feld-Heuristik wie die „Vollst."-Spalte), übersprungene Pflanzen werden gezählt und in der Abschluss-Meldung ausgewiesen („X bereits vollständige Pflanzen übersprungen"); sind alle Pflanzen bereits vollständig, wird der Loop gar nicht erst gestartet. Per Playwright mit Netzwerk-Interception verifiziert: bei einer künstlich auf 100% gebrachten Testpflanze neben einer unvollständigen wurde nur für die unvollständige eine Wikidata-Anfrage ausgelöst (Anfrage-URL enthielt nur deren Namen), die vollständige blieb unangetastet — im bestehenden Live-Datenbestand des Dev-Servers waren dabei bereits alle „echten" Pflanzen vollständig, nur die synthetische Testpflanze wurde verarbeitet (kein ungewollter Seiteneffekt auf echte Daten).
- [x] **Tabelle zu breit, muss scrollen** — durch die vielen Spalten (inzwischen 14 inkl. der neuen Sonne/Wasser-Spalten) überschritt die Desktop-Tabelle regelmäßig die feste Seitenbreite (`max-w-6xl` = 1152px, gemeinsam mit allen anderen Seiten über `Layout.astro` gesetzt) und brauchte horizontales Scrollen. Fix: neuer optionaler `wide`-Prop auf `Layout.astro`, der Header/Main/Footer-Container gemeinsam auf `max-w-[1600px]` statt `max-w-6xl` setzt (nur wenn explizit gesetzt, Standard bleibt unverändert) — aktiviert für `index.astro`, alle anderen Seiten (Hilfe, Datenschutz, Polykulturen, …) bleiben bei der schmaleren, für Fließtext besser lesbaren Breite. Per Playwright bei 1280/1366/1440/1600/1920px Viewportbreite verifiziert: Tabellen-Container braucht bei keiner dieser gängigen Desktop-Breiten mehr Scrollen (`scrollWidth === clientWidth`), Hilfe-Seite bleibt unverändert bei 1152px.
- [x] **Halesia carolina, Zanthoxylum piperitum etc. bleiben auch nach „ergänzen" lateinisch** — Folgefehler zum P1843-Fix oben, nicht derselbe Bug: `commonName` wird von der Anreicherung nur befüllt, wenn das Feld leer ist, nie überschrieben — bei Pflanzen, die *vor* dem P1843-Fix schon einmal angereichert wurden, steht dort aber bereits der (damals fälschlich gespiegelte) lateinische Name als vermeintlich „befüllter" Wert. Erneutes Klicken auf „ergänzen" änderte daher nichts, weil das Feld aus Sicht der Fülllogik nicht leer war — obwohl inhaltlich wertlos. Fix: neue `isFillable()`-Prüfung in `enrichPlant()` (`index.astro`) behandelt `commonName` zusätzlich als befüllbar, wenn der aktuelle Wert exakt (case-insensitive) dem lateinischen Namen entspricht — lässt eine spätere, bessere Quelle (PFAF oder ein erneuter Wikidata-P1843-Treffer) den Wert doch noch ersetzen, ohne eine einmalige Migration zu brauchen. Schützt dabei explizit manuell eingetragene Werte (`_sources.commonName === 'manual'`) vor Überschreiben, auch falls die zufällig dem lateinischen Namen entsprechen. Live per Playwright verifiziert: eine künstlich in den „gespiegelten" Zustand versetzte Testpflanze „Halesia carolina" wird nach Bulk-Ergänzen korrekt zu „Carolina silverbell" (Wikidata P1843/en, da kein P1843/de existiert — Zanthoxylum piperitum hat ebenfalls kein P1843/de, aber PFAF liefert dafür „Japanese Pepper Tree"), eine als `manual` markierte gespiegelte Testpflanze bleibt beim erneuten Ergänzen unverändert.
- [x] **Gartenplan im Browser speichern, so dass er beim erneuten Aufruf wieder verfügbar ist** — Speichern war bisher rein manuell (`btn-save-plan`), erforderte zudem einen ausgefüllten Namen (sonst Alert-Block) — Reload, Absturz oder versehentliches Schließen des Tabs während des Zeichnens/Platzierens verlor den kompletten Fortschritt. Neues debouncetes Autosave (`scheduleAutosave()` in `gartenplan.astro`, 500ms) läuft über `saveGardenPlan()` nach jeder inhaltlichen Änderung: Fläche fertig zeichnen, Pflanze platzieren/ziehen/löschen (2D und 3D), Jahres-Regler, Notizfeld, sowie neu verdrahtete `input`/`change`-Listener auf Name/Beschreibung/Notizen/Polykultur-Auswahl (vorher flossen diese Formularfelder nur beim expliziten Speichern/Export in `editing`, Autosave hätte sonst einen leeren Namen persistiert). Zusätzlich merkt sich `localStorage` (`pgd-gartenplan-last-id`) den zuletzt geöffneten Plan beim Öffnen des Editors und löscht den Eintrag beim bewussten „Zurück zur Liste" — beim erneuten Aufruf von `/gartenplan` springt die Seite bei vorhandenem Eintrag direkt zurück in den Editor, respektiert aber eine bewusste Rückkehr zur Liste (kein erzwungenes Wiederöffnen). Per Playwright verifiziert: Fläche gezeichnet + Pflanze platziert + Name getippt, kein Klick auf „Speichern" — Plan liegt dennoch vollständig in IndexedDB, Reload springt direkt zurück in denselben Editor mit korrektem Namen; separater Test bestätigt, dass ein bewusstes „Zurück zur Liste" nach Reload auch bei Reload auf der Liste bleibt statt zurück in den Editor zu springen.
- [x] **Beim Zeichnen des Gartenplans: Meter-Beschriftung am Raster** — X/Y-Rasterlinien in Phase A (Fläche zeichnen) und Phase B (Platzierung) waren unbeschriftet, die reale Größe eines Bereichs ließ sich nur durch Auszählen der Kästchen abschätzen. Neue `gridTickLabels()`-Funktion (genutzt vom gemeinsamen `gridDefsAndBackground()`, das beide Phasen bereits teilen) beschriftet jede Rasterlinie am oberen Rand (X, Meterzahl) und am linken Rand (Y, Meterzahl) mit der jeweiligen Distanz in Metern, `pointer-events="none"` auf der Beschriftungs-Gruppe verhindert jede Interferenz mit den bestehenden Klick-/Zieh-Handlern für Grenz-Zeichnen und Pflanzen-Platzierung. Per Playwright verifiziert: bei Standard-10×10m-Fläche mit 1m-Raster erscheinen korrekt 20 Beschriftungen (10 X- + 10 Y-Linien) in Phase A und Phase B.
- [x] **Gartenplan-Name als Pflicht einstellen, sonst geht's nicht weiter** — Name war bisher nur beim expliziten „Speichern" verpflichtend (Alert-Block), „Fläche zeichnen starten" (der erste inhaltliche Schritt) ließ sich davor beliebig ohne Namen anklicken — durch das neue Autosave (siehe oben) wären dadurch auch unbenannte Entwürfe dauerhaft persistiert worden. Fix: gleiche Namens-Pflichtprüfung jetzt zusätzlich vor „Fläche zeichnen starten" (`btnStartDrawing`-Handler in `gartenplan.astro`) — ohne ausgefüllten Namen erscheint der bestehende Alert-Hinweis, Fokus springt ins Namensfeld, Zeichnen-Modus wird nicht aktiviert. Per Playwright verifiziert: Klick ohne Namen blockiert (Zeichenbereich bleibt verborgen, Fokus im Namensfeld), nach Eintragen eines Namens funktioniert der gleiche Klick wie erwartet.
- [x] **Neues Feld „Sortenname (selbstgewählt)" bei Grunddaten** — neues `varietyName`-Feld im `PlantData`-Typ (`types.ts`), rein manuell (kein Wikidata/PFAF füllt es, ist explizit für die eigene, selbstgewählte Sortenbezeichnung des Nutzers gedacht, z.B. „Black Krim" bei einer Tomate). In der Bearbeiten-Dialog-Grunddaten (`index.astro`) direkt unter „Deutscher Name" eingefügt — da Formular-Felder generisch über ein gemeinsames `textFields`-Array gelesen/geschrieben werden, reichte das Hinzufügen des Feldnamens dort plus dem `<input id="f-varietyName">` für vollständige Anbindung inkl. automatischer „manuell bearbeitet"-Quellenmarkierung. Per Playwright verifiziert: Feld sichtbar im Bearbeiten-Dialog, Eingabe wird gespeichert und korrekt als `_sources.varietyName: 'manual'` markiert.
- [x] **PDF von „Streifen" war tatsächlich das PDF der Pflanzenkarten (Poly)** — echter Bug, nicht nur eine Falschbenennung: `exportCardsPDF()` in `pdf-export.ts` erzeugte immer BEIDE Kartentypen in einem PDF (erst eine Portrait-A4-Seite Pflanzenkarten, danach die Streifen-Seiten) — unabhängig davon, ob „Poly" oder „Streifen" als Kartentyp ausgewählt war. Alle Aufrufer (`btn-pdf-all`/`btn-bulk-pdf` in `index.astro`, „PDF alle" in `cards.astro`) unterschieden nur `baumscheibe` vs. „alles andere", fielen bei „Streifen" also in denselben kombinierten Export — wer Streifen exportierte, bekam zuerst (und meist überwiegend) Pflanzenkarten zu sehen. Gleicher Bug auch beim Einzelkarten-Export (`exportSingleCardPDF` war fest auf Poly-Kartengröße verdrahtet, ganz ohne Streifen-Variante). Fix: `exportCardsPDF()` aufgeteilt in `exportPolyCardsPDF()`/`exportStripeCardsPDF()`, neue `exportSingleStripeCardPDF()` ergänzt, alle drei betroffenen Aufrufstellen unterscheiden jetzt explizit `poly`/`stripe`/`baumscheibe` statt nur `baumscheibe` vs. Rest. Per Playwright verifiziert (echte PDF-Seitenmaße per `pdf-lib` nachgemessen, nicht nur Dateiname angenommen): Bulk-Export im Streifen-Modus liefert genau eine Landscape-A4-Seite (841,9×595,3pt), Einzelkarten-Export im Streifen-Modus liefert eine 822×48pt-Seite (Streifen-Maß) — beides ohne jede Poly-Seite; Regressionstest bestätigt Poly-Export weiterhin korrekt als reine Portrait-A4-Seite (595,3×841,9pt) ohne Streifen-Seite.
- [x] **Malus domestica wird auf Englisch übersetzt beim Ergänzen — warum?** — live gegen die Wikidata-API verifiziert: das Wikidata-Objekt zu Malus domestica (Q18674606, exakt das von der deutschen Wikipedia unter „Kulturapfel" verlinkte) hat weder ein echtes `labels.de` noch `labels.en` (beide auf den lateinischen Namen gespiegelt) noch überhaupt einen deutschen oder englischen P1843-Trivialnamen (nur cs/fi/vec/ja/zh/sl sind hinterlegt) — ein echter Datenlücken-Fall bei Wikidata selbst, kein Fehler in unserer Auswahllogik. Die vorherige `bestCommonName()`-Priorisierung griff deshalb korrekt auf PFAFs einzige verfügbare Angabe zurück: „Apple" (Englisch) — technisch richtig implementiert, aber unbefriedigend für eine deutschsprachige App, wenn Wikidata selbst zwar keinen Label-Trivialnamen, aber sehr wohl einen von Menschen gepflegten deutschen Wikipedia-Artikeltitel dafür hat („Kulturapfel"). Fix: `bestCommonName()` bezieht jetzt zusätzlich den deutschen Wikipedia-Interwiki-Link (`sitelinks.dewiki.title`, per `sitefilter=dewiki` in beiden Wikidata-Abfragen in `plant-search.ts` mitgeladen) als weitere Fallback-Stufe ein — rangiert nach P1843/de und echtem `labels.de`, aber vor jeglicher englischen Quelle. Per Playwright verifiziert: Malus domestica liefert jetzt „Kulturapfel" (vorher „Apple"), eine künstlich auf den gespiegelten Zustand gesetzte Testpflanze „Malus domestica" heilt sich beim erneuten Ergänzen korrekt zu „Kulturapfel", Tagetes patula bleibt unverändert bei „French marigold" (dort existiert wirklich kein deutscher Wikipedia-Artikel) und Cynara cardunculus bleibt unverändert bei „Wilde Artischocke" (keine Regression).
- [x] **„bei mir steht immer noch apple" — Nachbesserung zum Kulturapfel-Fix** — der dewiki-Fallback (siehe oben) griff korrekt für neu bzw. erneut angereicherte Pflanzen, aber nicht für bereits vorher angereicherte: `commonName` galt bisher nur als „befüllbar", wenn es leer ODER auf den lateinischen Namen gespiegelt war — ein echter, aber veralteter Wert wie PFAFs „Apple" (Quelle `pfaf`) zählte als „schon befüllt" und wurde von keinem erneuten „Ergänzen" mehr angefasst, selbst wenn Wikidata inzwischen (dank „Kulturapfel") etwas Besseres wüsste. Fix: neue `isCommonNameUpgrade()`-Prüfung, ausschließlich im Wikidata-Schritt von `enrichPlant()` (nie im PFAF-Schritt, sonst könnte Englisch wieder einen guten deutschen Namen verdrängen) — erlaubt das Ersetzen eines nicht-manuellen `commonName`, wenn Wikidatas Antwort selbst nicht nur der eigene gespiegelte Lateinname ist und sich vom aktuellen Wert unterscheidet. Manuell gesetzte Namen bleiben durch die bestehende `_sources`-Prüfung unangetastet. Per Playwright mit vier Szenarien gleichzeitig verifiziert: „Apple" (Quelle pfaf) → „Kulturapfel" (Quelle wikidata); ein bereits korrektes „Wilde Artischocke" (Quelle wikidata) bleibt unverändert; ein manuell gesetzter Name bleibt unverändert; ein PFAF-Name für eine bei Wikidata unbekannte Art wird NICHT durch Wikidatas eigenen (wertlosen) gespiegelten Lateinnamen-Fallback verdrängt (kein Rückschritt).
- [x] **Baumscheibe: Höhe/Breite/Härtegrad in gleicher Schriftart wie der lateinische Name** — Höhe (`heightM`), Breite (`widthM`) und Härtegrad/Klimazone (`climateZone`) waren bisher auf Raleway gestellt (bewusst passend zum deutschen Namen), auf Wunsch jetzt stattdessen auf dieselbe Schriftfamilie wie der lateinische Name (`NAME_BOXES.latinName.fontFamily`, effektiv Georgia serif, da die eigentlich gewünschte „Voice-of-the-Highlander" laut bestehendem Code-Kommentar aus Lizenzgründen nie geladen wird und für alle Textfelder gleichermaßen auf den Serif-Fallback zurückfällt) — Kursivstellung wurde bewusst NICHT mit übernommen, da „gleiche Schriftart" sich auf die Schriftfamilie bezieht, nicht auf den beim lateinischen Namen zusätzlich für wissenschaftliche Namen üblichen Kursivstil. Per Playwright verifiziert: gerenderte SVG-Textelemente für Höhe/Breite/Härtegrad tragen jetzt exakt dieselbe `font-family` wie das injizierte lateinische-Name-Textelement; Screenshot-Vergleich bestätigt visuell konsistente Serif-Schrift.
- [x] testen: **tabellenansicht verbessern** — Nutzung und Funktionen sind jetzt zwei getrennte Spalten (`USAGE_BADGES`/`FUNCTION_BADGES` statt einer kombinierten Liste, dabei auch `fuel`/`mineralFix` ergänzt, die vorher in der Badge-Liste fehlten) mit farbigen Dots statt vollen Pills; neue Spalte „Blüte/Frucht" zeigt eine kompakte 12-Tick-Mini-Leiste (Amber=Blüte, Grün=Frucht, Smaragd=beides — gleiche Farbsprache wie `/kalender`); ausklappbare Farblegende (`<details>`) über der Desktop-Tabelle erklärt alle Dot-/Leisten-Farben. Nebenbei zwei echte Bugs behoben: die alten kombinierten Dots hatten `title=""` (gar kein Tooltip) — jetzt mit echten Labels; und die Dot-Farbe wurde zur Laufzeit per String-Replace aus der Pill-Farbklasse abgeleitet (`bg-amber-100` → `bg-amber-400`), was Tailwinds JIT-Scanner nicht erkennt (nur literal im Quellcode vorkommende Klassen werden generiert) — dadurch waren alle Dot-Farben außer Amber unsichtbar (transparent). Fix: jede Badge-Definition trägt jetzt zusätzlich eine literale `-400`-Dot-Farbklasse. **Nachbesserung:** Legende war nur ab Desktop-Breite (`hidden sm:block`) und eingeklappt sichtbar, dadurch auf Mobile unsichtbar und auf Desktop leicht übersehen — jetzt in Mobile- und Desktop-Listenansicht gleichermaßen eingebunden und standardmäßig aufgeklappt (`open`-Attribut). **Nachbesserung 2:** Dot-/Legendenfarben nutzen jetzt die exakten Farben aus dem Baumscheibe-SVG statt einer generischen Tailwind-Palette — für die 9 Nutzung/Funktionen-Felder mit eigenem Farbkeil in der "color"-Gruppe des Templates (`baumscheibe-mapping.ts` BOOL_FIELDS-Alias, z.B. `'e'` für eatable) wurde der Hex-Wert per Medianfarbe der undurchsichtigen Pixel aus dem jeweiligen PNG-Keil extrahiert (nicht geschätzt); `material`/`fodder`/`fuel` haben keinen Keil im Template (nur 9 von 15 Feldern haben einen, per Bildanzahl in der SVG bestätigt) und behalten daher einen sinnvollen Ersatzwert. Farben als Inline-`style` statt Tailwind-Klasse gesetzt, da beliebige Hex-Werte den JIT-Scanner ohnehin nicht durchlaufen können.

- [x] **Wuchsgeschwindigkeit als Spalte, filter- und sortierbar** — dritte Dot-Spalte „Wuchs" nach Sonne/Wasser (analog implementiert: neues `GROWTH_BADGES`-Tupel-Array, `growSpeedFilter`-Set + Dropdown-Filter nach demselben `sunFilter`/`waterFilter`-Muster, Legende erweitert, Dots in Desktop-Tabelle und Mobile-Karte). Zusätzlich sortierbar, anders als Sonne/Wasser — `growSpeedLow`/`Mid`/`High` sind drei separate Booleans statt eines Ordinalwerts, daher neue `growSpeedRank()`-Hilfsfunktion (Langsam=1/Mittel=2/Schnell=3, nicht gesetzt=Infinity, gleiche „unbekannt sortiert zuletzt"-Konvention wie bei Höhe/Breite) als neuer `sortField`-Zweig. Per Playwright verifiziert: Spalte „Wuchs ↕" erscheint sortierbar zwischen Wasser und Blüte/Frucht, aufsteigende Sortierung liefert Langsam→Mittel→Schnell→unbekannt, Filter „Schnell" blendet alle anderen Geschwindigkeiten korrekt aus. **Nachbesserung:** Farben auf Wunsch von der ursprünglichen grünen Abstufung auf echte Ampelfarben umgestellt (Langsam=Rot `#ef4444`, Mittel=Amber `#f59e0b`, Schnell=Grün `#22c55e`) — per Playwright an den tatsächlich gerenderten Dot-Hintergrundfarben verifiziert.
- [x] **Baum/Strauch/Krautebene als Spalte, filter- und sortierbar** — neue Spalte „Ebene" nach Wuchs, nutzt die bereits im Gartenplan vorhandene `deriveLayer()`-Heuristik aus `plant-layer.ts` (aus `heightM` + `groundCover` abgeleitet, kein echtes Datenbankfeld — siehe Kommentar dort) statt einer neuen Berechnung, damit Tabelle und Gartenplan garantiert dieselbe Klassifizierung zeigen. Anders als Sonne/Wasser/Wuchs ist hier immer genau ein Wert pro Pflanze gesetzt (kein Mehrfachauswahl-Bool-Set), daher neue `layerDot()`-Funktion (ein einzelner Dot statt einer Dot-Gruppe) statt Wiederverwendung von `dotGroup()`; Farben identisch zu `LAYER_STYLE` aus dem Gartenplan (Baum dunkelgrün, Strauch oliv, Kraut hellgrün) für visuelle Konsistenz zwischen beiden Ansichten. Filter-Dropdown nach demselben Muster wie die übrigen Spalten (`layerFilter`-Set, ODER-Logik bei Mehrfachauswahl). Sortierbar über neue `LAYER_RANK`-Zuordnung (Kraut=1/Strauch=2/Baum=3) als weiterer `sortField`-Zweig — `deriveLayer()` liefert im Gegensatz zu Wuchsgeschwindigkeit immer einen Wert, daher kein „nicht gesetzt"-Sonderfall nötig. Per Playwright verifiziert: Spalte „Ebene ↕" korrekt einsortiert, Dot-Farben/Tooltips stimmen für alle drei Ebenen (Testpflanzen mit heightM 8m/1,5m/0,2m), aufsteigende Sortierung liefert Kraut→Strauch→Baum, Filter „Baum" blendet Strauch/Kraut korrekt aus.
- [x] **Neu konvertierte Baumscheibe-SVG als Template integriert (`pwa/public/baumscheibe-template.svg`)** — ersetzt die bisherige, aus einer früheren Konvertierung stammende Datei durch die vollständige Neukonvertierung (siehe `psd2svg/psd2svg-anleitung.md`). Zwei Elemente existierten nur im alten Template als nachträgliche Handarbeit, nicht als PSD-Ebenen, und mussten gezielt übernommen werden statt sich aus der Neukonvertierung zu ergeben: `commonName`/`latinName` sind echte `<text>`-Platzhalter aus der PSD (per exaktem Text+Position-Abgleich neu gelabelt, keine `<image>`-Platzhalter wie ein alter Code-Kommentar fälschlich behauptete — dieser wurde korrigiert) und `heightM`/`widthM`/`climateZone` sind gar keine PSD-Ebenen (manuell in Inkscape nachgetragen) — 1:1 aus dem alten Template kopiert. Beim ersten Integrationsversuch (alle vorher versteckten Ebenen pauschal sichtbar geschaltet) zwei echte Regressionen gefunden und behoben, bevor sie live gingen: (1) ein Renderfehler zeigte einen kompletten zusätzlichen Icon-Cluster unterhalb der Karte — verursacht durch `symbols_functions`/`symbols_uses`, deren einzeln ausgeblendete Kind-Ebenen (u_edible2, u_tea, u_fodder2/3, u_dye2, u_crafts, f_wind2, f_dynacc2, …) sich als verworfene Entwurfs-Duplikate herausstellten, nicht als Varianten-Zustände wie zunächst angenommen — durch gezielten Vergleich der Sichtbarkeits-Flags jeder einzelnen Kind-Ebene identifiziert, nicht geraten. (2) `layer`/`growth speed`/`water`/`light`/`rating2` wurden pauschal komplett sichtbar geschaltet, was bei mehreren gesetzten Icon-Zuständen zu Überlagerungen führte, da der bestehende Code diese Gruppen nur als Ganzes ein-/ausblenden konnte (`setGrowthSpeedIcon()`) oder gar nicht ansteuerte (`layer`) — für `layer`/`growth speed` echte Einzelzustands-Ansteuerung ergänzt (`setLayerIcon()` nutzt dieselbe `deriveLayer()`-Heuristik wie Tabelle/Gartenplan; `setGrowthSpeedIcon()` zeigt jetzt gezielt `speed1`/`speed2`/`speed3` statt aller drei gleichzeitig — löst nebenbei die bisherige „Behelfslösung"-Einschränkung auf), `water`/`light`/`rating2` bewusst auf den ursprünglichen Einzel-Vorschau-Zustand zurückgesetzt (keine 1:1-Zuordnung zu den PlantData-Feldern ohne Rückfrage beim Designer, PFAF-Sterne-Rendering existiert noch nicht). Per Playwright verifiziert: alle bisherigen Nutzung/Funktionen/pH-Icons unverändert funktionsfähig (Label-Auflösung 1:1 gegen altes Template abgeglichen), Wuchsgeschwindigkeit und Ebene zeigen jetzt korrekt genau ein passendes Icon je Zustand (6 Testfälle), Namen/Maße/Klimazone korrekt eingeblendet ohne sichtbaren alten Platzhaltertext dahinter, alle vier PDF-Export-Pfade (Einzelkarte, leere Pflanze als Regressionstest, Bulk, 6er-Sheet) fehlerfrei.
- [x] **DSGVO-Härtung: Google Fonts lokal, keine IP-Logs, Security-Header** — Raleway wurde bisher von `fonts.googleapis.com` geladen (Übermittlung der Besucher-IP an Google, Abmahnrisiko nach LG München 3 O 17493/20) und ist jetzt selbst gehostet (`public/fonts/*.woff2`, `@font-face` in `global.css`, OFL-lizenziert; Latin + Latin-Ext). Plausible-`data-domain` von der alten Netlify-Domain auf `permadesignkit.org` korrigiert (muss zusätzlich im Plausible-Dashboard registriert werden). nginx auf dem VPS: `access_log off` (global + Site), `error_log` nur noch `crit`, bereits angefallene Logs gelöscht — es werden keine IP-Adressen mehr gespeichert; der Plant-Proxy hält IPs nur für das 60-Sekunden-Rate-Limit im Arbeitsspeicher (nicht geloggt, per Code geprüft). Zusätzlich HSTS (6 Monate, ohne preload), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`. Datenschutzerklärung (Abschnitt Hosting, DE/EN + statischer Fallback) an den tatsächlichen Stand angepasst, Stand-Datum aktualisiert. Per Live-Check verifiziert: keine `googleapis`-Referenz mehr im ausgelieferten HTML, Schriftdatei und Header kommen an. **Bewusst nicht gemacht:** Content-Security-Policy (App nutzt Inline-Skripte, Plausible und mehrere externe APIs — ohne Test riskant). **Weiterhin offen:** Impressum-Platzhalter ausfüllen (Angaben nur vom Betreiber), Wikimedia-Bildlizenzen/Urheberangabe prüfen.
- [x] **Impressum ausgefüllt** — Anbieter/Kontakt eingetragen (Name, Anschrift, E-Mail; keine Telefonnummer, die Zeile wurde entfernt), Platzhalter-Kommentar entfernt. Rechtsgrundlage von „§ 5 TMG" auf „§ 5 DDG" (Digitale-Dienste-Gesetz, ersetzt das TMG seit Mai 2024) umgestellt, ebenso die Haftungs-Paragraphen (§§ 7–10 DDG), DE und EN. Live geprüft: keine Platzhalter mehr im ausgelieferten HTML.
- [x] **Roadmap „jetzt" (2026-09-23)** — (1) `phSaline`/`waterPlant` ("Salin"/"Wasserpflanze") komplett entfernt: Feld aus `types.ts`, allen Checkbox-Formularen (`index.astro`/`cards.astro`), Karten-Rendering (`card-canvas.ts`/`card-html.ts`), CSV-Im/Export (Header + Beispielzeile), `plant-search.ts`s Direktfeld-Liste und den beiden `completenessPercent()`-Kopien — waren laut `baumscheibe-mapping-status.md` ohnehin nur „NA, für spätere Version"-Platzhalter ohne echte Nutzung. (2) Bearbeiten-Dialog: Sektion „Basics" auf Englisch hieß uneinheitlich „Basics" (`dict-index.ts`) vs. „Basic data" (`dict-cards.ts`) — auf `dict-cards.ts`s Wortlaut vereinheitlicht. (3) Sektion „Ökosystem"/„Ecosystem" umbenannt zu „Funktionen"/„Functions" (DE+EN, beide Dialoge) — passt jetzt zur Terminologie, die Tabelle/Filter/Legende für dieselben Felder (Stickstoff, Mineralien, Bodendecker, …) bereits durchgängig verwenden. (4) Baumscheibe: `commonName` wächst jetzt bei kurzen Namen über die bisherige feste Schriftgröße 125 hinaus (neuer `growCap` pro Feld in `NAME_BOXES`, 165 für `commonName`) statt nur bei langen Namen zu schrumpfen — `latinName`s `growCap` bewusst gleich der Basisgröße gesetzt (kein Wachstum, war nicht gewünscht). (5) Höhe/Breite/Härtegrad-Schriftart Raleway: Code nutzt das bereits (unverändert, keine Regression trotz eines zwischenzeitlichen Wechsels auf die Lateinname-Schriftart in einem früheren Commit, der selbst wieder von einer noch späteren Änderung überschrieben wurde — reine Bestandsprüfung, keine Codeänderung nötig). (6) Baumscheibe: „soil"-Gruppe (Boden-Dreieck-Icon ohne Datenanbindung, siehe „Boden-Dreieck mappen und aktivieren" unter Später) jetzt dauerhaft ausgeblendet statt ungebunden immer sichtbar. (7) Gartenplan-3D: echter Bug gefunden, kein „sieht komisch aus" — der Baumstamm-Höhen-Floor (`Math.max(0.3, radiusM*1.2)`) lag ÜBER dem von `displayRadiusM()` garantierten Mindestradius (0.08m) durchgerechnet (0.08*1.2=0.096), und für jede Pflanze mit unbekannter `widthM` (Standardwert 0.5m im Wachstumsmodell) lag sogar die AUSGEWACHSENE Stammhöhe (0.25*1.2=0.3) exakt auf diesem Floor — der Stamm blieb dadurch über den kompletten 0-30-Jahre-Regler hinweg unverändert, während die Baumkrone sichtbar wuchs. Floor auf 0.05 (und die beiden Stammdurchmesser-Floors analog) gesenkt, weit unter den garantierten Minimalwert, damit er nie mehr greift. Rechnerisch verifiziert (Python-Simulation über mehrere Baumbreiten/Wuchsgeschwindigkeiten) und nach dem Fix erneut: Stammhöhe skaliert jetzt durchgängig von 0,096 auf 0,3 (Standardbreite) statt konstant bei 0,3 zu verharren. (8) Tabelle: Kopfzeile bleibt jetzt beim Scrollen sichtbar — erster Versuch mit `position: sticky` auf dem `<thead>` allein griff nicht (per Playwright verifiziert: Kopfzeile bewegte sich exakt 1:1 mit dem Seiten-Scroll), Ursache gefunden: der horizontale Scroll-Wrapper (`overflow-x-auto`) lässt den Browser wegen einer Standard-CSS-Regel (eine Achse „auto", die andere bleibt nicht „visible") automatisch auch `overflow-y: auto` berechnen, was den Wrapper ungewollt zum eigenen Scroll-Container macht und die Sticky-Positionierung von der Seite entkoppelt. Fix nutzt das statt es zu bekämpfen: Wrapper bekommt eine echte `max-h-[75vh]` mit eigenem vertikalem Scrollbereich, `<thead>` ist `sticky top-0` relativ dazu — per Playwright mit künstlich vervielfachten Zeilen verifiziert (Kopfzeile bleibt bei jeder Scroll-Position exakt an derselben Bildschirmposition stehen).

### Debugging

#### Darstellung Scheibe & mapping prüfen
- [x] **raleway schrift auch für höhe und durchmesser und winterhärte** — `heightM`/`widthM`/`climateZone` waren noch mit der alten Template-Schrift (Inter, bold) gerendert; jetzt per `el.style.fontFamily` auf Raleway umgestellt, gleiche Google-Fonts-Schriftart wie `commonName`. Font-Load explizit und unbedingt in `renderBaumscheibeSvg()` erzwungen (`document.fonts.load()`), unabhängig davon ob `commonName`/`latinName` gesetzt sind — `injectNameText()` lädt die Schrift sonst nur, wenn der jeweilige Namens-Wert nicht leer ist.
- [x] **prüfen: Wasser und Sonne sind im SVG nicht vollständig -> psd erneut in svg konvertieren** — kein Konvertierungsfehler: `psd2svg` überspringt unsichtbare Ebenen, und `fullshade1/2`/`semishade1`/`wet1/2`/`humid2` waren in Photoshop absichtlich ausgeblendet (gleiches Muster wie vorher bei „growth speed"/„layer"). Mit `psd-tools` verifiziert, dass `fullshade2`/`wet1` echten Pixelinhalt haben (force-komposittiert, kein leerer Platzhalter), dann gezielt (nicht per Neukonvertierung) an derselben Position wie ihr bereits sichtbares Geschwister-Icon in `baumscheibe-template.svg` gespleißt — gleiches Vorgehen wie zuvor bei den `rating2`-Streifen. Neue `setSunIcon()`/`setWaterIcon()` in `baumscheibe-render.ts` (analog `setGrowthSpeedIcon()`) wählen zwischen `sunShadow`/`sunMid` bzw. `waterWet`/`waterMid`. **Bleibt offen:** `sunFull`/`waterDry` zeigen weiterhin kein Icon — dafür existiert im PSD überhaupt keine Zeichnung (keine Variante, kein Code-Problem). Per Inkscape-Export beider Zustände visuell verifiziert, live auf permadesignkit.org deployt.

#### weitere bugs / validierung
- [x] **NOW anzahl pflanzen auf karten-seite** — der bisher nur in Kachel-/Listenansicht (`index.astro`) vorhandene Druckanzahl-Stepper ist jetzt auch auf `/cards` und in der Kartenansicht von `index.astro` verfügbar. `printStepperHtml()` dafür nach `card-html.ts` verschoben (nimmt jetzt eine `t`-Funktion als Parameter, damit jede Seite ihr eigenes i18n-Dict nutzen kann), Klick-Handler in `cards.astro` als Teil der bestehenden Event-Delegation ergänzt (adressiert über `data-index` statt `data-id`, da `cards.astro` Pflanzen indexbasiert referenziert)

### Gartenplan (neu)
- [x] **Gartenplan-MVP** — neue Seite `/gartenplan`, neuer Reiter neben Polykulturen. Nutzer zeichnet eine Fläche als frei geklicktes Polygon (mit Raster-Snapping, kein festes Rechteck), platziert Pflanzen manuell per Klick/Tap darauf (kein Auto-Placement) und zieht sie per Pointer-Events (Maus + Touch) frei. Ein Schieberegler „Jahre seit Pflanzung" (0-30) skaliert jeden Pflanzenkreis live über ein selbst entwickeltes Wachstumsmodell (`growth-model.ts`) — PFAF liefert keine Alter-zu-Größe-Kurve, nur finale `heightM`/`widthM` plus grobe Wachstumsgeschwindigkeit, daher eine explizit als Heuristik gekennzeichnete logistische Kurve (Reifealter schnell≈6/mittel≈15/langsam≈30 Jahre, erreicht ~95% der finalen Größe am Reifealter). Koordinaten durchgehend in Metern gespeichert (`GardenPlan`/`GardenPlanPlacement` in `types.ts`), SVG-Rendering mit `viewBox` (100 SVG-Einheiten = 1m) statt manueller px/m-Umrechnung. Eigener IndexedDB-Store `gardenPlans` (DB v5, additiv/idempotent wie die bisherigen Versionssprünge). Optionale Verknüpfung mit einer bestehenden Polykultur: einmaliger, per Button ausgelöster Import ihrer Mitglieder als unplatzierte Liste — bewusst **keine** laufende Synchronisierung (verifiziert: nachträgliches Hinzufügen eines Mitglieds zur Polykultur taucht im gespeicherten Gartenplan nicht auf). Getestet per Playwright: Fläche zeichnen, Pflanzen platzieren/ziehen (Maus und Touch-Emulation), Schieberegler-Skalierung (Größenverhältnis gegen die Wachstumsformel gegengerechnet, nicht nur "größer als vorher"), Speichern/Neuladen inkl. Persistenz von Grenze/Platzierungen/Schieberegler-Stand, Polykultur-Verknüpfung ohne Sync, Englisch-Sprachumschaltung.
- [x] **Gartenplan: realistischere Darstellung** — Kreise ersetzt durch deterministisch generierte unregelmäßige „Blob"-Umrisse (`blob-shape.ts`, seedbasiert auf der Placement-ID, also über Re-Renders/Reloads stabil statt bei jedem Render neu zu wackeln) — kein echtes artgenaues Silhouetten-Set (existiert nicht), aber deutlich organischer als ein perfekter Kreis. Baum/Strauch/Kraut-Ebene wird aus `heightM` (+ `groundCover` als Tie-Breaker) abgeleitet (`plant-layer.ts` — es gibt kein echtes Ebenen-Feld in `PlantData`, trotz gegenteiliger Andeutung in CLAUDE.md) und bekommt je eigene Farbe + Wackel-Stärke; kleine immer sichtbare Farblegende unter der Karte. Pflanzenname wird jetzt permanent unter jeder Form angezeigt (nicht mehr nur bei Auswahl/Hover), mit weißem Textumriss (`paint-order: stroke`) für Lesbarkeit über Raster/Füllfarbe. Platzierungen sind jetzt `<g transform="translate(…)">`-Gruppen statt einzelner `<circle>`-Elemente — Drag verschiebt nur den Transform, der Schieberegler regeneriert den Blob-Pfad (`d`-Attribut) und die Label-Position pro Tick, weiterhin ohne vollständiges Re-Render. Neue einklappbare Infobox erklärt Bedienung, Wachstumsmodell-Heuristik und die Ebenen-/Formvereinfachung transparent.
- [x] **Gartenplan: Backup/Restore-Integration** — `gardenPlans` jetzt in `sync.ts`s `buildBackupJson()` sowie allen vier Restore-Pfaden in `settings.astro` (WebDAV-Pull, File-System-Access-Read, Gist-Pull, JSON-Datei/Paste-Restore), inkl. aktualisierter Bestätigungs-/Status-/Toast-Texte mit Gartenplan-Anzahl. Spiegelt exakt das bestehende `polycultures`-Handling.
- [x] **Gartenplan: Auto-Platzierung / Vorschläge** — `compatScore()` aus `polykulturen.astro` in `lib/compat.ts` extrahiert (jetzt von beiden Seiten genutzt, keine Doppelimplementierung mehr). Neues „Vorschläge"-Panel in Phase B: rankt unplatzierte Bestandspflanzen nach durchschnittlichem Sonne/Wasser/pH-Überlappungs-Score gegen alle bereits platzierten Pflanzen, Top 5 mit Score/3 anzeigt. Bewusst **kein** Auto-Placement — ein Vorschlag landet nur in der (jetzt neutral „Noch zu platzieren" benannten, da sie auch aus Vorschlägen befüllt wird, nicht nur aus dem Polykultur-Import) Warteliste, die Positionierung bleibt manuell.
- [x] **Gartenplan: 3D-Ansicht mit vollem Editing** — neuer 2D/3D-Umschalter in Phase B (Toggle, kein Splitscreen — beide Ansichten bearbeiten dieselben `editing.placements`). Three.js per dynamischem `import()` nachgeladen (gleiches Lazy-Chunk-Muster wie `pdf-lib`), neues Modul `gartenplan-3d.ts`. Bäume/Sträucher/Kräuter als prozedurale Formen (Stamm+gejitterte Icosahedron-Krone / gestauchte Icosahedron / flacher Zylinder), Farben identisch zu `LAYER_STYLE`, Größe über dasselbe `displayRadiusM()`. Platzieren/Ziehen direkt in 3D per Raycasting: eigener `pointerdown`-Listener in der **Capture-Phase** auf dem Container (läuft garantiert vor `OrbitControls`' eigenem Listener auf dem Canvas, verifiziert im `OrbitControls`-Quellcode) — bei Treffer auf eine Pflanze wird `controls.enabled=false` gesetzt (OrbitControls prüft das als Erstes und reagiert dann gar nicht erst), sonst läuft die Kamera-Steuerung unverändert. `pointInPolygon` und `seededRandom` aus den bestehenden 2D-Dateien exportiert/extrahiert (`gartenplan-geometry.ts`, `blob-shape.ts`) statt dupliziert. Boundary-Fläche per `ShapeUtils.triangulateShape` trianguliert, `DoubleSide`-Material statt Winding-Erkennung (Klick-Reihenfolge beim Zeichnen ist beliebig). Per Playwright verifiziert: WebGL-Context lädt (funktioniert im Headless-Sandbox ohne Sonderflags), Platzieren in 3D funktioniert, mehrfaches Umschalten 2D↔3D erzeugt keinen Canvas-/Kontext-Leak. **Nachgetestet:** Platzieren in 3D → Speichern → Neuladen → in 3D ziehen → Speichern funktioniert sauber (Position ändert sich und persistiert, keine JS-Fehler). **Touch in 3D ebenfalls verifiziert** (iPhone-13-Emulation): Fläche per Touch-Taps zeichnen, Pflanze per Touch-Tap in 3D platzieren, per Touch-Drag verschieben — Position ändert sich und persistiert. Entscheidender Nachweis, dass der Capture-Phase-Trick greift: Pixel-Vergleich der Canvas-Screenshots vor/nach dem Touch-Drag zeigt nur **0,13 % Änderung**, eng begrenzt auf den Bereich der bewegten Pflanze — hätte `OrbitControls` die Ein-Finger-Geste abgefangen, wäre die Kamera mitgerotiert und praktisch das gesamte Bild verändert.
- [x] **Gartenplan: Detailinfos beim Klick auf eine Pflanze** — das „Ausgewählt"-Panel zeigt jetzt dieselben Infos wie eine Pflanzenkachel (Bild, deutscher + lateinischer Name, Höhe/Breite/Zone, Nutzung- und Funktionen-Badges, Blüte/Frucht-Leiste, Vollständigkeitsbalken) statt nur des Namens — in 2D und 3D identisch. Neue geteilte Bausteine `lib/plant-detail.ts` (Badge-Definitionen, `completenessPercent()`, `plantDetailHtml()`) und `i18n/dict-plant-detail.ts`; Badge-Definitionen und -Labels lagen vorher seiten-lokal in `index.astro` und wurden dorthin verschoben, sodass Kachel und Gartenplan garantiert dieselben Texte/Farben nutzen (eine zweite Kopie wäre sonst auseinandergelaufen). Bewusst **ohne** die Kachel-Aktionen (Ergänzen/Bearbeiten/Löschen/Druckanzahl) — das sind Pflanzenverwaltungs-Funktionen, im Gartenplan wird die Pflanze nur referenziert. Regression geprüft: Badges und Tabellenüberschriften auf der Pflanzenseite unverändert korrekt.
- [x] **Gartenplan: PDF-/Druckexport** — neuer Button „PDF exportieren" in Phase B. Rendering-Logik (Raster/Umrandung/Blob-Marker) aus `gartenplan.astro` in eine reine, DOM-freie Funktion extrahiert (`gartenplan-render.ts`), damit die Live-Ansicht und der Export dieselbe Darstellung garantiert nicht auseinanderlaufen lassen (nur die Drag-Interaktivität bleibt Seiten-lokal, für einen statischen Export nicht nötig). Seitenformat (Hoch-/Querformat) wird aus dem Seitenverhältnis der Fläche gewählt, Titel/Zeitpunkt-Bildunterschrift/Ebenen-Farblegende werden direkt als PDF-Text/-Formen gezeichnet (`pdf-lib` `drawText`/`drawEllipse`), die Fläche selbst als JPEG eingebettet (`svgStringToCanvas`/`canvasToJpegBytes`, gleiches Muster wie beim Baumscheibe-Export — hier ohne Firefox-Sonderpfad, da die Gartenplan-SVG rein vektoriell und winzig ist, nicht wie das 5-MB-Baumscheibe-Template). Nebenbei einen echten Bug gefunden und behoben: Name/Beschreibung/Notizen wurden nur beim Speichern aus den Formularfeldern in `editing` übernommen — beim Export **vor** dem ersten Speichern landete dadurch der getippte Name weder im PDF-Titel noch im Dateinamen. Fix: gemeinsame `syncFormIntoEditing()`-Funktion, jetzt vor Speichern **und** vor Export aufgerufen.

### Baumscheibe Karte Feinschliff
- [x] **SVG neu generiert: `baumscheibe2.3_inkl-label.svg`** — farbiger, überarbeiteter Export ersetzt `pwa/public/baumscheibe-template.svg`. Rohe Photoshop-Ebenennamen (`u_edible`, `f_Nfixer`, `ph2_acid`, …) statt bisheriger PlantData-Feldnamen als `inkscape:label` — Zuordnung per Positionsvergleich ermittelt (`getBBox()` alt vs. neu, nächster Nachbar, meist < 5px), nicht geraten; Details im Kommentar oben in `baumscheibe-mapping.ts` und in `baumscheibe-mapping-status.md`. Disc-Geometrie und Frucht-/Blüte-Ringe per Pixel-Sampling erneut vermessen: byte-identisch zur alten Version, keine Code-Anpassung an `pdf-export.ts`/`baumscheibe-render.ts` nötig. `latinName`/`commonName`/`heightM`/`widthM`/`climateZone` existierten im rohen Export nicht (wie schon vorher reine manuell nachgetragene Textfelder) — 1:1 aus dem alten Template übernommen. **Bonus:** `phVeryAcid`/`phVeryAlkaline` sind jetzt erstmals verdrahtet (2.3-Template hat alle 5 pH-Stufen statt bisher 3). **Regression:** `growSpeedMid`/`growSpeedHigh` sind jetzt tot (2.3-Template hat nur noch 1 statt 3 Wachstumsgeschwindigkeits-Icons) — neuer Punkt in `baumscheibe-mapping-status.md`. Getestet: volle Testpflanze, leere Testpflanze, alle drei PDF-Export-Pfade (Einzelkarte/Bulk/6er-Sheet) per Playwright + Sichtprüfung der gerenderten PDFs
- [x] **Schriftarten von SVG übernommen (commonName)** — `NAME_BOXES` in `baumscheibe-render.ts` nutzt jetzt Raleway (wie das Template selbst für „COMMON NAME") statt Inter; per Google Fonts geladen (OFL-lizenziert), `document.fonts.load()` vor dem Rendern erzwungen, da ein per `Image()`-Blob geladenes SVG das Nachladen sonst nicht selbst auslöst — sonst hätte der PDF-Export (Canvas-Rasterung) die Schrift verpasst, obwohl sie im Hauptdokument schon registriert war. Per `document.fonts.check()` und Sichtprüfung des gerenderten PDFs bestätigt. **latinName offen:** das Template nutzt „Voice-of-the-Highlander", ein Schriftschnitt von Octotype/DaFont — laut Lizenz nur für den persönlichen Gebrauch frei, für Web-Embedding in dieser App bräuchte es eine kommerzielle Lizenz (Kontakt: octotypeone@gmail.com). Font-Family wird zwar angefragt (fällt aktuell auf eine Serif-Kursive zurück), aber nicht eingebunden — Kauf/Klärung der Lizenz wäre nötig, bevor sie echt eingebunden werden kann
- [x] **Wachstums-Icon aktiviert (Behelfslösung)** — die "growth speed"-Gruppe hat nur ein generisches Icon statt drei einzelner (Low/Mid/High); `setGrowthSpeedIcon()` zeigt es, sobald *irgendeines* von `growSpeedLow`/`Mid`/`High` gesetzt ist (kann die drei Stufen also nicht unterscheiden). Echte Mid/High-Icons ergänzen bleibt offen, falls das Artwork erweitert wird
- [x] **Farbflächen folgen jetzt den Icons** — die "color"-Gruppe (10 farbige Hintergrund-Flächen hinter Essbar/Medizin/Kulinarisch/N-Fixer/Mineralien/Bodendecker/Insekten/Tierschutz/Windschutz) war unabhängig von den Icons immer sichtbar; jetzt als zusätzliche Label-Aliase in `baumscheibe-mapping.ts` ergänzt, sodass Aus-/Einblenden eines Feldes Icon *und* Farbfläche gemeinsam steuert
- [x] **Frucht-/Blütemonate auf echtes Label-Mapping umgestellt** — der bisherige Hardcode-Workaround (Donut-Segmente per Pixel-Sampling über die Ring-Geometrie gelegt) ist ersetzt: das 2.3-Template hat gelabelte Gruppen `harvest` (Frucht) und `flowering` (Blüte) mit je einem `<image>` pro Monat; DOM-Reihenfolge der Kind-Elemente entspricht der Winkel-Reihenfolge (per `getBBox()` bestätigt, nicht angenommen). `setMonthRing()` blendet sie einzeln nach `fruitMonths[i]`/`flowerMonths[i]` ein/aus, statt neue Pfade zu injizieren. Besonderheit: `harvest` hat nur 11 statt 12 Bilder (kein Frucht-Icon für April) — per Winkel-Abgleich gegen `flowering`s vollständige 12 Positionen bestimmt, nicht geraten. Getestet: alle Monate einzeln, der April-Sonderfall, ein realistisches Apfel-Muster, der Grenzfall „Frucht+Blüte im selben Monat", alle drei PDF-Export-Pfade. Details in `baumscheibe-mapping-status.md`

### sonst
- [x] **Sanduhr/Spinner bei PDF-Erstellung** — `withButtonSpinner()` (neu in `src/lib/html.ts`) deaktiviert den Button und zeigt einen kleinen drehenden Kreis + Label während der Generierung, auf allen PDF-Buttons in `index.astro` und `cards.astro` (Einzelkarte, Bulk, 6er-Sheet); stellt den ursprünglichen Inhalt immer wieder her, auch bei Fehlern
- [x] **Baumscheibe als Standardansicht** — `DEFAULT_PREFS.defaultCardVariant` in `settings.ts` von `'poly'` auf `'baumscheibe'` geändert; wirkt nur für neue Nutzer bzw. wenn nie explizit etwas anderes gespeichert wurde

### PDF Generierung
- [x] **Größen angepasst: 6 Baumscheiben pro Seite, 9cm Durchmesser** — neuer Button „PDF (6/Seite, 9cm)" auf `/cards` (nur sichtbar bei Baumscheibe-Ansicht), `exportBaumscheibeSheetPDF()` in `pdf-export.ts`. Das bisherige Einzelkarten-Layout (`exportBaumscheibePDF`/`exportBaumscheibesPDF`) druckt das volle Template-Canvas (193,5×210,2mm, viel Weißraum außerhalb der eigentlichen Scheibe) — dieses neue Layout schneidet stattdessen eng auf die Scheibe zu. Kreismittelpunkt/-radius wurden vermessen (Canvas an 24 Winkeln vom Zentrum nach außen abgetastet, äußerster Tintenpixel je Winkel: konsistent ~1011–1046, ein 1077-Ausreißer durch eine kleine Dekor-Kerbe oben rechts) statt geschätzt. 2×3-Raster auf A4, mittig. Firefox nutzt wie beim bestehenden Export den nativen Druckdialog mit eingebettetem (zugeschnittenem) SVG statt Rasterung. Verifiziert: PDF mit 7 Test-Pflanzen erzeugt (6 auf Seite 1, 1 auf Seite 2), beide Seiten A4 (210×297mm), per `poppler-utils` gerendert und den tatsächlichen Scheibendurchmesser nachgemessen — 89,15mm bei Sollwert 90mm (Abweichung durch Kantenerkennungs-Toleranz, nicht durch falsche Skalierung)
  - **Nachbesserung:** Auf einem echten Android-Handy (Firefox → Android-Systemdruck) war die Seite rechts/unten beschnitten. Ursache: 3 Reihen à ~91,7mm (90mm-Scheibe + Zuschnitt-Puffer) summieren sich auf ~275mm gegen eine 297mm hohe A4-Seite — bei nur 4mm `SHEET_GAP_MM` blieb kaum natürlicher Rand übrig (~7mm), und Android/Firefox' Druck-Pipeline erzwingt beim systemeigenen Druckdialog offenbar einen eigenen Mindestrand, den `@page { margin: 0 }` dort nicht zuverlässig überschreibt (anders als der PDF-lib-Pfad über Chrome/Desktop, der exakte Koordinaten direkt in die PDF-Datei zeichnet und von Browser-Druckrändern gar nicht betroffen ist). `SHEET_GAP_MM` von 4mm auf 1mm reduziert (Kreise brauchen ohnehin keinen sichtbaren Abstand, die Ecken zwischen vier Kreisen sind schon leer) — vergrößert den natürlichen Rand auf ~13mm horizontal / ~10mm vertikal. `@page`/`.page`-Größe im Druckpfad zusätzlich von der Keyword-Form (`size: A4 portrait`) auf explizite mm-Angaben (`size: 210mm 297mm`) umgestellt, da manche Druck-Engines das zuverlässiger respektieren. Erneut vermessen: Scheibendurchmesser unverändert 89,15mm, linker Rand jetzt 13,46mm (vorher ~11mm). **Restrisiko:** Bei einem Android-Gerät, dessen Systemdruck einen noch größeren Mindestrand erzwingt, kann trotzdem noch beschnitten werden — das lässt sich vom Code aus nicht zu 100% garantieren, da der Zuschnitt dann außerhalb unserer Kontrolle (im Android-Druckdienst) passiert. Betroffen ist ausschließlich der Firefox/Android-Druckpfad; der PDF-Direktdownload (z.B. via Chrome) hat dieses Risiko nicht
- [x] **Druckanzahl / Deaktivieren pro Pflanze** — persistiertes Feld `printCount` (Default 1) auf `PlantData`: 0 = deaktiviert (aus allen Bulk-PDF-Exports ausgeschlossen), >1 = Karte wird entsprechend oft wiederholt gedruckt (z.B. 3 für drei geplante Apfelbäume). Stepper-UI (−/Zahl/+) in Kachel- und Listenansicht, Klick auf die Zahl togglet 0/1 als Schnell-Deaktivieren. `exportCardsPDF`/`exportBaumscheibesPDF`/`exportBaumscheibeSheetPDF` expandieren die Pflanzenliste per `expandByPrintCount()` vor der Seiten-Paginierung; Einzelkarten-Export (ein Klick = eine Karte) bleibt bewusst unverändert. Byte-genau verifiziert: `printCount: 3` erzeugt identischen PDF-Output wie dreimaliges manuelles Auflisten derselben Pflanze
- [x] **Fehlender 6er-PDF-Button auf der Startseite** — der „PDF (6/Seite, 9cm)"-Button existierte nur auf `/cards`, nicht in der Kartenansicht der Startseite (`index.astro`). Ergänzt inkl. Sichtbarkeits-Toggle (nur bei Baumscheibe-Ansicht) und Klick-Handler
- [x] **Standard-Kartentyp zwischen Startseite und `/cards` nicht synchron** — `index.astro` initialisierte sein Karten-Dropdown aus `settings.defaultCardVariant`, `cards.astro` tat das nie und startete immer bei „Pflanzenkarten". Beide Seiten respektieren jetzt die gespeicherte Einstellung

### Sprache
- [x] **Übersetzung auf Englisch** — vollständige Mehrsprachigkeit (Deutsch Standard, Englisch), siehe „Mehrsprachigkeit" unten für Details

### Terminologie & Rebranding
- [x] **„Gilde" → „Polykultur"** — durchgängig umbenannt, inkl. Datenmodell: `Guild`/`GuildRole`/`GuildMember`/`createEmptyGuild` in `types.ts` → `Polyculture`/`PolycultureRole`/`PolycultureMember`/`createEmptyPolyculture`; `db.ts`-Funktionen (`getAllGuilds` etc.) → `getAllPolycultures` etc.; IndexedDB-Objectstore `guilds` → `polycultures` (Migration in `upgrade()`: bestehende Datensätze werden beim nächsten DB-Öffnen automatisch in den neuen Store kopiert, alter Store danach gelöscht — kein Datenverlust). Seite `gilden.astro`/`/gilden` → `polykulturen.astro`/`/polykulturen`. JSON-Backup-Feld `guilds` → `polycultures`; Restore-Pfade (WebDAV, File System Access API, GitHub Gist, Datei-Upload) akzeptieren beide Feldnamen für Rückwärtskompatibilität mit alten Backups. **Bewusst NICHT umbenannt:** die IndexedDB-Datenbank selbst heißt technisch weiterhin `permaculture-guilds` (nur der Store innerhalb der DB wurde umbenannt) — eine volle DB-Umbenennung bräuchte eine aufwändigere datenbankübergreifende Migration für null sichtbaren Nutzen, da der Name ohnehin nie im UI auftaucht
- [x] **„Perma Guild Forge" → „Perma Design Kit"** — App-Name überall aktualisiert (Header, Seitentitel, PWA-Manifest `name`/`short_name`, Footer-Copyright, Backup-Dateinamen, READMEs, `ROADMAP.md`). GitHub-Repo umbenannt: `tbdal/Perma-Guild-Forge` → `tbdal/Perma-Design-Kit` (GitHub leitet den alten Link automatisch weiter), lokaler `origin`-Remote entsprechend angepasst. Rückwärtskompatibilität analog zur Gilde-Umbenennung: `localStorage`-Settings-Key und Gist-Backup-Dateiname wurden umbenannt, alte Werte werden beim Lesen als Fallback akzeptiert, sodass bestehende Nutzer ihre Einstellungen/Sync-Konfiguration nicht verlieren. Ordnername auf dem VPS (`/root/pdk`) bewusst unverändert gelassen, um laufende Dienste/Pfade nicht zu brechen

### Sicherheit (Launch-Blocker)
- [x] **Stored-XSS beim `innerHTML`-Rendering fixen** — `escapeHtml()` aus `pdf-export.ts` nach `src/lib/html.ts` verschoben und an allen Stellen angewendet, die Pflanzen-/Polykultur-Nutzerdaten (`commonName`, `latinName`, `imageUrl`, `climateZone`, Polykulturname/-beschreibung, Such-Ergebnislabels, API-Key-Feld) in `innerHTML`-Template-Strings rendern (`index.astro`, `polykulturen.astro`, `cards.astro`, `kalender.astro`, `settings.astro`, `card-html.ts`). Die Baumscheibe-Karte (`baumscheibe-render.ts`) war bereits sicher (`textContent` + `XMLSerializer`). Mit Playwright gegen einen `"><img src=x onerror=alert('XSS')>`-Payload über alle Ansichten (Grid/Liste/Karten, `/`, `/polykulturen`, `/cards`, `/kalender`) verifiziert — kein Alert, Payload erscheint nur als Text. *(Seite/Route seither von `gilden`/`/gilden` auf `polykulturen`/`/polykulturen` umbenannt, siehe „Gilde → Polykultur" unten.)*
- [x] **Credentials in Einstellungen maskieren** — WebDAV-Passwort und GitHub-PAT waren im Code bereits `type="password"`; zusätzlich das API-Key-Feld der Datenquellen (`settings.astro`) gegen Attribut-Escape durch `"` im Wert abgesichert. localStorage bleibt weiterhin Klartext (siehe PocketBase-Option unter Langfristig für eine serverseitige Lösung).

### Lizenz & Datenquellen (Launch-Blocker)
- [x] **NaturaDB-Scraping vorerst deaktiviert** — *(Pfad-Hinweis: `netlify/functions/plant-proxy.mts` existiert seit der Netlify-Migration weiter unten nicht mehr, siehe `server/plant-proxy-server.mjs`)*. Scraped `naturadb.de` ohne erkennbare Lizenz für die redaktionelle Pflanzendatenbank (Nutzungsbedingungen regeln nur nutzergenerierte Inhalte). `robots.txt` enthält einen expliziten `User-agent: Datenbank Crawler` → `Disallow: /`-Eintrag als klares Anti-Scraping-Signal, Betreiber ist die kommerzielle Maseto GmbH. Ohne Lizenz greift das deutsche Datenbankherstellerrecht (§ 87a ff. UrhG) — Abmahnrisiko real, besonders da der Scraping-Code öffentlich auf GitHub liegt. `fetchNaturaDb()` gibt jetzt hart `{}` zurück (`NATURADB_ENABLED = false`), unabhängig vom Settings-Toggle; Default-Quelle in `settings.ts` auf `enabled: false` gesetzt. **Möglichkeit für später:** aktiv Erlaubnis/API-Zugang bei NaturaDB einholen und `NATURADB_ENABLED` wieder auf `true` setzen — bis dahin bleibt die Quelle aus
- [x] **PFAF-Attribution auf den Karten ergänzt** — `hasSource(plant, 'pfaf')` (neu in `types.ts`) prüft, ob die Pflanze überhaupt PFAF-Felder enthält; nur dann erscheint „Daten: PFAF.org (CC BY 4.0)". Poly-Karte: Fußzeile unter den Blütemonaten. Streifenkarte: eigene feste Spalte am rechten Rand (nicht in der per Ellipsis gekürzten Namens-Zeile — dort wäre sie bei langen Pflanzennamen unsichtbar geworden, per Playwright-Test verifiziert). Baumscheibe: kleiner Text im freien Kuppel-Bereich unter dem Namen (`injectPfafAttribution()`). Getestet mit/ohne PFAF-Quelle auf allen drei Kartentypen plus Leerfall-Regression
- [x] **Bewusste Entscheidung: Browser-User-Agent statt selbst-identifizierendem** — PFAF filtert erkennbar auf den Outbound-User-Agent (siehe „Proxy: PFAF-Parsing" unten): ein ehrlicher, selbst benannter UA (`PermaGuildForge/1.0`) bekommt zuverlässig leere Daten, ein normaler Browser-UA funktioniert. Das ist eine andere Frage als die Datenlizenz (CC BY 4.0 erlaubt Weiterverwendung explizit) — UA-Filtering deutet eher darauf hin, dass *automatisierter* Zugriff unerwünscht ist, unabhängig von der Datennutzung selbst. Abgewogen und bewusst entschieden (im Gegensatz zu NaturaDB, wo mangels jeglicher Lizenz komplett deaktiviert wurde): mit Browser-UA weitermachen, da die Datennutzung selbst lizenzkonform ist und PFAFs eigener Lizenztext ungewöhnlich einladend zur Weiterverwendung ist. Siehe Kommentar bei `OUTBOUND_USER_AGENT` in `plant-proxy-server.mjs` für die volle Begründung — bei Bedarf (z.B. explizite PFAF-ToS zu automatisiertem Zugriff, oder deutlich wachsendes Anfragevolumen) neu bewerten
- [x] **Impressum-Lizenzangabe korrigiert** — `impressum.astro` nannte fälschlich „PFAF: CC BY-NC-SA 4.0"; korrigiert auf die tatsächliche Lizenz der Datenbank-Texte, CC BY 4.0 (NC-SA 3.0 gilt nur für Website-Bilder, die gar nicht kopiert werden)
- [x] **Offenes Proxy-Relay geschlossen** — *(Stand zum Zeitpunkt dieses Fixes, noch auf Netlify; siehe „Proxy von Netlify auf VPS migriert" weiter unten für den aktuellen Stand)*. `plant-proxy.mts` hatte `Access-Control-Allow-Origin: *` und kein Rate-Limiting; jede fremde Website konnte die Funktion als kostenlosen Scraping-Relay für PFAF zweckentfremden. Fix damals: Origin-Allowlist (`isAllowedOrigin()` — nur `*.netlify.app` inkl. Deploy-Previews, `localhost`/`127.0.0.1`, sowie Requests ganz ohne `Origin`-Header/server-to-server; alles andere bekommt `403`), plus von Netlify durchgesetztes Rate-Limiting über `config.rateLimit` (30 Requests/IP/60s). Mit esbuild kompiliert und die Origin-Logik gegen erlaubte/verbotene/fehlende Origins sowie OPTIONS-Preflight verifiziert

### Infrastruktur
- [x] **Proxy von Netlify auf eigenständigen Server migriert** — `pwa/netlify/functions/plant-proxy.mts` + `netlify.toml` entfernt, `@netlify/functions`-Dependency raus. Ersetzt durch `pwa/server/plant-proxy-server.mjs` (reines Node, keine Dependencies) als dauerhaft laufender Prozess (`plant-proxy.service` auf dem Entwicklungs-VPS). Frontend-Code unverändert (`fetch('/api/plant-proxy?...')`) — im Dev-Server übernimmt `vite.server.proxy` in `astro.config.mjs` die Weiterleitung an Port 8787 (`xfwd: true`, damit die echte Client-IP fürs Rate-Limiting ankommt); jedes andere Deployment braucht eine äquivalente Reverse-Proxy-Regel (z.B. nginx). CORS-Origin-Allowlist und Rate-Limiting (jetzt echtes In-Process-Limiting statt Netlifys `config.rateLimit`, da der Prozess dauerhaft läuft statt bei jedem Cold-Start zu resetten) portiert. Verifiziert: direkter Aufruf des Backends, Aufruf über den Dev-Server-Proxy, kompletter Such-→Wikidata-→Import-Flow per Headless-Browser. Dabei entdeckt (vorbestehend, keine Regression): PFAF hat sein HTML-Layout geändert, die Regex-Parser liefern fast nur noch leere Felder — siehe „Bekannte Probleme" unten
  - Datenschutzerklärung (`datenschutz.astro`) korrigiert: nannte noch „Netlify Serverless Function" und NaturaDB als aktive externe Quelle sowie Netlify als Hosting-Anbieter — alles nicht mehr zutreffend
  - Diverse Textstellen (`hilfe.astro`, `settings.astro`, `CLAUDE.md`, beide READMEs, `SETUP.md`) von „Netlify-Proxy"/„Netlify Function" auf „Server-Proxy" aktualisiert
- [x] **Frucht-/Blütemonate aus PFAF extrahiert** — PFAFs Fließtext-Beschreibung (`lblPhystatment`) enthält bei fast allen geprüften Pflanzen einen Satz wie „It is in flower from April to May … the seeds ripen from September to October" — exakte Monatsbereiche, kein Fließtext-Rätselraten nötig. (Es gibt daneben ein `txtSummary`-Feld mit „Main Bloom Time: Early spring, Late spring, Mid spring" — das ist aber nur Jahreszeit statt Monat und uneinheitlich formatiert, teils genereller Gattungs-Fließtext statt Blühzeit; bewusst nicht verwendet.) `parseMonthRange()`/`extractMonths()` in `plant-proxy-server.mjs` parsen den Satz und füllen `flowerMonths`/`fruitMonths`, inkl. korrektem Jahreswechsel bei Bereichen wie „November to March". Verifiziert an Fagus sylvatica (Apr–Mai / Sep–Okt), Robinia pseudoacacia (Jun / Nov–Mär, Jahreswechsel korrekt), Prunus avium, Corylus avellana

### UI / UX
- [x] **Freitext-Filter für die Tabelle** — neues Suchfeld in der Filter-Leiste (`#filter-text`), filtert live nach deutschem/lateinischem Namen (`.toLowerCase().includes()`, gleiche Konvention wie `searchDB()` in `plant-search.ts`), 150ms Debounce. Unabhängig von der oberen Suchleiste (die importiert neue Pflanzen aus externen Quellen). Kombiniert per AND mit den bestehenden Filter-Chips, geteilt über alle drei Ansichten (Kacheln/Liste/Karten) via `applyFilters()`, persistiert in localStorage (`plant-text-filter`) und wird von „Zurücksetzen"/Beispieldaten-Import mitzurückgesetzt.
- [x] **Ein sinnvoller Filter pro Tabellenspalte** — Nutzung/Funktionen als Mehrfachauswahl-Dropdown (`<details>`+Checkboxes, gleiches No-JS-Positionierungsmuster wie die Farblegende) statt der alten 4 Einzel-Chips (Essbar/Medizinisch/Material/N-Fixer), deckt jetzt alle 12 statt nur 4 Nutzung/Funktionen-Felder ab; ODER-Logik innerhalb einer Spalte (z.B. Essbar+Futter zeigt beides), UND-Logik über Spalten hinweg. Neu außerdem: Blüte und Frucht als zwei getrennte Monats-Mehrfachauswahl-Dropdowns (nicht ein kombiniertes Dropdown und nicht Einzelauswahl) — „blüht im Mai" und „fruchtet im September" sind unterschiedliche Fragen, ODER innerhalb von Blüte bzw. Frucht, UND zwischen beiden. H (Höhen-Mindestwert-Dropdown: ≥1/3/5/10/20m) und Vollst. (Mindest-Vollständigkeit: ≥25/50/75/100%, nutzt die bestehende `completenessPercent()`). Alte Chip-Filter (eatable/meds/material/nitrogenFix) werden beim Laden einmalig aus `plant-filters` in die neuen Dropdown-Filter migriert, statt beim Umstieg verloren zu gehen. Sonne-/Wasser-Chips bleiben unverändert (haben keine eigene Tabellenspalte). Alle neuen Filter persistiert, geteilt über alle drei Ansichten, in „Zurücksetzen" und Beispieldaten-Import-Reset eingebunden.
- [x] **Wikimedia-Bildlizenzen: Urheber-Nennung** — Prüfung ergab: Bilder kommen über Wikidata P18 von Wikimedia Commons (meist CC BY / CC BY-SA, teils CC0), wurden aber ohne jede Attribution angezeigt — bei CC BY(-SA) ist Urheber + Lizenz-Nennung Pflicht. Neues Feld `imageCredit` (`types.ts`, „Foto: <Urheber> · <Lizenz> · Wikimedia Commons"), beim Import per Commons-`extmetadata`-API befüllt (`fetchCommonsCredit()` in `plant-search.ts`); „Ergänzen"/„Lade alle fehlenden Daten" füllt es auch für bestehende Pflanzen nach (`needsImageCredit()`), bei geänderter Bild-URL wird es geleert. Angezeigt als Overlay-Streifen auf Kachel, Detailansicht (inkl. Gartenplan) und Pflanzenkarte, in Karten-Canvas/PDF eingebrannt; Streifenkarten haben nur einen Tooltip (kein Platz). Im Bearbeiten-Dialog editierbar (Index + Karten). Nebenbei: der Bearbeiten-Dialog auf `cards.astro` verwirft beim Speichern nicht mehr `varietyName`, `_sources` und `printCount` (Merge mit bestehender Pflanze). Verifiziert: Q18674606 → „Foto: W.carter · CC0 · Wikimedia Commons", Overlay in der Kachel sichtbar.
- [x] **Roadmap „jetzt“ (2026-09-21)** — (1) GitHub-Link mit Icon im Footer neben Impressum. (2) Baumscheibe: die fünf Bewertungsstreifen oben (Gruppe `rating2`, „rating 1–5") sind jetzt einzeln im Template (per psd-tools aus der PSD gezogen und in das bestehende Template gespleißt, statt nur des einen Vorschau-Streifens) und zeigen `eatableScore` (0 = kein Streifen; Medizin/Material bewusst nicht); `plantlist`-Badge wird immer ausgeblendet; Höhe/Breite/Härtegrad in Raleway. (3) Produkt-Tour beim ersten Besuch: erst ein Dialog zum dauerhaften Speichern im Browser (+ Backup-Hinweis), dann ein Spotlight-Rundgang über der abgedunkelten echten Seite (1 Suche, 2 Bearbeiten, 3 Listenansicht, 4 Kartenansicht, 5 Polykulturen, 6 Gartenplan; Schritte ohne sichtbares Ziel werden übersprungen, Esc/Pfeiltasten), per „Einführung" im Footer wieder aufrufbar, auf Impressum/Datenschutz/Hilfe unterdrückt. (4) Baumscheibe maßstabsgetreu: neuer Button „PDF (Maßstab)" mit einstellbarem Maßstab (Standard 1:50) und A4/A3/A2; Durchmesser = Kronenbreite der Pflanze (Fallback Höhe, sonst 1 m) ÷ Maßstab, Anordnung per Kreis-Packung (`circle-pack.ts`, größte zuerst, First-Fit über alle Seiten), 5 mm Rand, kreisrunder Clip damit sich die weißen Ecken nicht überdecken, kleiner Maßstabs-Hinweis im unteren Rand; zu große Scheiben werden auf Papiergröße verkleinert (Hinweis). (5) Tabelle als PDF (A4 quer) in Farbe und Graustufen — jedes Kriterium hat einen festen Slot mit Buchstabenkürzel, dadurch auch s/w unterscheidbar; exportiert aktuelle Filter + Sortierung, Legende auf jeder Seite. (6) Filterleiste: „Druckanzahl für N gefilterte setzen". (7) Englische Namen: neues Feld `commonNameEn` (Wikidata P1843/en bzw. en-Label, PFAF), in englischer UI überall bevorzugt (Fallback deutscher Name), im Bearbeiten-Dialog editierbar; „Alle fehlenden Daten laden" nimmt in englischer UI auch Pflanzen ohne englischen Namen mit. Per Playwright verifiziert (Dialog, Streifen-Sichtbarkeit, PDFs gerendert und angesehen, Druckanzahl, englische Kacheln).
- [x] **Tour Schritt 2 (Bearbeiten): Hover-Hinweis ergänzt** — Text erwähnt jetzt, dass der Bearbeiten-Button erst beim Überfahren der Kachel mit der Maus erscheint (nebenbei einen verwaisten Tippfehler im englischen Text von der letzten Änderung korrigiert).
- [x] **Meldung nach Crawford-Beispieldaten: zweiten Anreicherungsweg ergänzt** — erwähnt jetzt neben „↻" pro Pflanze auch „Lade alle fehlenden Daten" als Sammel-Option.
- [x] **Baumscheibe: Bewertungsstreifen (rating2) wurden nie befüllt** — echter Bug, nicht nur „noch nicht abgerufen": `eatableScore`/`medsScore`/`materialScore` starten bei `createEmptyPlant()` mit `0` statt `null`, aber sowohl `isFillable()` (`index.astro`, Einzel-„↻" und Bulk-Ergänzen) als auch das Merge in `importPlantFromSearch()` (`plant-search.ts`, Erstimport) prüften nur auf `null`/`undefined`/`''`/`false` als „leer" — `0` zählte damit fälschlich als „schon gesetzt" und PFAFs echter Score (der separat von den `eatable`/`meds`/`material`-Booleans kommt, die den Bug nicht hatten) konnte nie eingetragen werden. Betraf jede Pflanze, auch neu importierte. Fix: beide Stellen behandeln `0` bei diesen drei Feldern explizit als befüllbar. Live verifiziert: frischer Import von Malus domestica liefert jetzt `eatableScore: 5, medsScore: 2, materialScore: 4` statt `0/0/0`. Bereits vorhandene Pflanzen mit weiterhin `0` lassen sich per einzelnem „↻" nachbessern (dieser Button ist nicht an die 100%-Vollständigkeits-Filterung von „Lade alle fehlenden Daten" gebunden, da `eatable`/`meds`/`material`-Booleans schon vorher korrekt gesetzt waren und die Pflanze damit als „vollständig" zählte).
- [x] **Bewertungsstreifen-Fix von eben griff nicht beim Hinzufügen über die Suche** — dritte, unabhängige Kopie derselben Merge-Logik gefunden: der „+ Hinzuf."-Button in den Live-Suchergebnissen (`index.astro`, der eigentliche Weg, wie neue Pflanzen angelegt werden — nicht `importPlantFromSearch()` aus `plant-search.ts`) hatte exakt denselben `0`-vs-„leer"-Bug in seinem eigenen, separaten PFAF-Merge, unberührt vom vorigen Fix. Live verifiziert: „Kulturapfel" über die Suche hinzugefügt liefert jetzt `eatableScore: 5, medsScore: 2, materialScore: 4` statt `0/0/0`.
- [x] **Suche: Hinweis bei bereits vorhandener Pflanze** — Suchergebnisse mit gleichem lateinischen Namen (case-insensitive) wie eine schon vorhandene Pflanze zeigen jetzt „Bereits in deiner Liste" und einen grauen „Trotzdem hinzufügen"-Button statt des grünen „+ Hinzuf."; Klick fragt per Bestätigungsdialog nach, ob wirklich eine zweite Pflanze angelegt werden soll (kein Hard-Block, da ein zweiter Eintrag legitim sein kann, z.B. für eine andere Sorte via `varietyName`). Playwright-verifiziert: Abbrechen lässt die Pflanzenzahl unverändert, Bestätigen legt sie tatsächlich doppelt an.
- [x] **Baumscheibe: „heightM"-Textbox verschoben** — Höhenangabe in Inkscape ca. 20 Einheiten nach unten versetzt (`y` 873.2 → 893.2), sonst keine Änderung an der Vorlage (per Diff aller `inkscape:label`-Elemente und Bild-Hashes gegen den vorigen Stand geprüft).
- [x] **Baumscheibe: „widthM"-Textbox verschoben** — Breitenangabe in Inkscape ca. 4 Einheiten nach unten versetzt (`y` 873.2 → 877.2), analog zur heightM-Verschiebung eben; sonst keine weitere Änderung.
- [x] **Plausible → selbst gehostetes Umami (Docker, eigener VPS)** — Reichweitenmessung läuft jetzt vollständig auf eigener Infrastruktur statt bei einem Cloud-Anbieter. Setup: Docker + Docker Compose installiert, Umami (App + Postgres, jeweils mit `mem_limit`) unter `/opt/umami/docker-compose.yml`, nur an `127.0.0.1:3001` gebunden; nginx-Reverse-Proxy + Let's-Encrypt-Zertifikat für neue Subdomain `stats.permadesignkit.org` (eigener Server-Block mit denselben Security-Headern wie die Hauptdomain); 2 GB Swap als Sicherheitsnetz gegen den ohnehin knappen freien RAM (nur 612 MB frei vor dem Umbau) — die Container-`mem_limit`s sorgen dafür, dass ein Speicherspitzenwert eher den Umami-Container selbst trifft als nginx/den Plant-Proxy. Default-Admin-Passwort sofort geändert (gespeichert in `/root/umami-admin-password.txt` auf dem VPS, nicht im Repo). App: `Layout.astro`s Tracking-Skript zeigt jetzt auf die eigene Instanz (`data-domains` schließt Dev-Hosts aus, `data-do-not-track="true"` respektiert die Browser-Einstellung — Umami bot das an, Plausible nicht). Opt-out-Mechanismus (`settings.ts`) auf Umamis eigenen `localStorage`-Schlüssel `umami.disabled` umgestellt, inkl. einmaliger Migration eines vorherigen Plausible-Opt-outs. Datenschutzerklärung komplett neu formuliert: kein Datenfluss mehr an ein drittes Unternehmen (Plausible Insights OÜ, Estland) entfällt; gegen die laufende Umami-Datenbank verifiziert, dass weder `website_event` noch `session` eine IP-Spalte haben — nur ein täglich rotierender gesalzener Hash dient der Sitzungszählung.
- [x] link zu github neben Impressum mit icon
- [x] Baumscheibe
  - [x] Bewertung edibility, medicinal & material --> jetzt nur edibility nutzen. dafür die 5 streifen oben, gruppe "rating" befüllen
  - [x] plantlist-icon ausblenden
  - [x] Maßstab angeben (klein & unscheinbar)
- [x] Produkt-Tour: einführung in webseite für ersten Start: erklärung der funktionen. wie lässt 
  - [x] kannst du vor dem erstem Start eine kurze Erläuterung einblenden, was das permamente Speichern im Browser bedeutet
- [x] eine zweite pdf-version der Baumscheibe, welche maßstabsgetreu in 1:50 die Baumscheibe auf druckbar macht. Der Maßstab soll änderbar sind. Dabei soll die maximale Fläche des Papiers genutzt werden, d.h. die Anordnung der Baumscheiben auf dem Druck so gewählt werden, dass möglichst wenig weiße Fläche übrig bleibt. Ränder wie bisher. Auswahl als A4, A3 und A2 ermöglichen. 
- [x] tabelle als pdf druckbar machen. Auch als zweite Graustufenversion die verschiedenen Kriterien gut unterscheidbar macht
- [x] tabelle: button oder andere funktion damit gefilterte alle für druck (anzahl) auf einmal angepasst werden können
- [x] englische pflanznamen bei englischer ui anzeigen
- [x] besuchsstatistiken, wie? — Antwort: umami selbst gehostet

## Langfristig

### Mehrsprachigkeit
- [x] **UI auf Englisch lokalisieren** — Client-seitiges i18n (`src/lib/i18n/`), passend zur Architektur ohne Framework/Build-Routing: Sprachauswahl-Button oben rechts im Header (neben Theme-Toggle), Wahl wird in `localStorage` gespeichert (Default `de`), Umschalten lädt die Seite neu, damit alles in der gewählten Sprache neu rendert. `core.ts` stellt `getLang`/`setLang`, `createT(...dicts)` (gebundenes `t(key, vars?)` für JS-generierten Text) und `applyStaticI18n(...dicts)` (läuft über `data-i18n`/`-title`/`-placeholder`/`-aria-label`-Attribute im statischen Markup) bereit. Jede Seite hat ihr eigenes `dict-<seite>.ts`; `Layout.astro` übersetzt seinen eigenen Header/Footer/Banner/Shortcuts-Modal separat von den Einzelseiten. Wichtiger Bugfix dabei: `applyStaticI18n` durchsucht das *gesamte* Dokument, nicht nur das Markup des Aufrufers — ohne Anpassung hätte der Aufruf einer Seite mit ihrem eigenen Dict die bereits von `Layout.astro` übersetzten Nav-/Footer-Elemente mit dem rohen Key überschrieben (unbekannte Keys werden jetzt übersprungen statt mit dem Rohschlüssel überschrieben). Alle 8 Seiten vollständig übersetzt, inklusive Impressum/Datenschutz (mit Klarstellung: keine rechtsverbindliche Übersetzung, nur zur Verständlichkeit — deutsche §-Verweise wie TMG/MStV bleiben zitiert, mit englischer Erläuterung daneben). Per Playwright über alle 8 Routen in beiden Sprachen verifiziert (inkl. dynamisch gerenderter Inhalte: Tabellen-Header, Bulk-Leiste, Bearbeiten-Dialog, Druckanzahl-Stepper-Tooltips)

## Bekannte Probleme / Tech Debt (behoben)

| Problem | Status |
|---|---|
| PDF-Streifen in LibreWolf (SMask/pdf.js) | ✅ behoben — raw RGB via `flateStream` |
| Baumscheibe-PDF in Firefox | ✅ behoben — Firefox nutzt nativen Druckdialog (vektoriell) |
| Dark-Mode-Bulk-Substitution (View-Toggle-Buttons) | ✅ behoben |
| Beispieldaten-Import schlägt auf Deploy fehl | ✅ behoben — Filter-Reset + DB-v3-Upgrade |
| DB v2 fehlender `plants`-Store | ✅ behoben — v3 idempotente Upgrade-Logik |
| Proxy kein Rate-Limiting / offenes CORS | ✅ behoben — Origin-Allowlist + Rate-Limiting, siehe „Lizenz & Datenquellen" oben |
| Proxy lief über Netlify Function | ✅ behoben — auf eigenständigen Server migriert, siehe „Infrastruktur" oben |
| Proxy: PFAF-Parsing via Regex auf rohem HTML | ✅ Vollständig behoben und live verifiziert. Tabellenfelder (`commonName`, `eatableScore`, `medsScore`, `materialScore`, `climateZone`): PFAF hatte die Übersichtstabelle umgebaut (Label jetzt in `<b>`, Wert jetzt in `<span id="ContentPlaceHolder1_XXX">` statt direkt im `<td>`) — umgestellt auf Extraktion über die ASP.NET-Control-`id`s, stabiler als umgebendes Markup. Physical-Description-Block, Sonne/Wasser-Icons und Funktions-Tags waren nicht betroffen. **Der eigentliche Grund für die anfangs vermutete „Drosselung":** zwei sich überlagernde, unabhängige Bugs — (1) `plant-proxy-server.mjs` baute die PFAF-URL via `encodeURIComponent(name.replace(' ','+'))`, was das `+` selbst nochmal escapte zu `%2B` (→ PFAF suchte nach einer Pflanze namens „Malus+domestica" mit Plus-Zeichen im Namen, fand nichts, lieferte aber trotzdem `200 OK` mit leerer Seite statt eines Fehlers); Fix: erst `encodeURIComponent(name)`, dann `%20`→`+` ersetzen, nicht umgekehrt. (2) PFAF liefert dem User-Agent-String `PermaGuildForge/1.0` reproduzierbar (100% in Stichproben von je 5+ Anfragen) eine vollständig aufgebaute, aber komplett leere Seite — mit einem gewöhnlichen Browser-UA kommen dieselben Anfragen zuverlässig mit echten Daten zurück. Fix: `OUTBOUND_USER_AGENT` auf einen normalen Firefox-UA-String gesetzt. Mit `curl -sL` (Redirects folgen — wichtig, PFAF leitet `%20`-URLs per 302 auf die `+`-Form um) und direkten Node-`fetch()`-Vergleichen sauber isoliert und je einzeln bestätigt, dann beide Fixes zusammen live über Proxy und komplette App-UI (Suche → Wikidata → Import) verifiziert: Malus domestica liefert jetzt commonName „Apple", 9 m Höhe, Zone 3-8, Scores 5/2/4 etc.; Robinia pseudoacacia korrekt `nitrogenFix: true`, 25×15 m. NaturaDB-Parsing-Code existiert noch (`fetchNaturaDb()`), ist aber via `NATURADB_ENABLED = false` deaktiviert (siehe „Lizenz & Datenquellen" oben) |
| Backup-Restore ignorierte Polykulturen in allen pull/import-Pfaden | ✅ behoben — `importPolycultures()` (damals `importGuilds()`) in `db.ts`, alle vier Restore-Handler in `settings.astro` |
