# eWolfe – Versionsgeschichte und Einzelheiten (aus CLAUDE.md ausgelagert am 06.12.2026, vollständige Fassung)

## Was das ist
eWolfe ist eine persönliche Lebensentwicklungs-App (Deutsch, mit Englisch umschaltbar):
Lebensrad mit sechs Bereichen (Gesundheit, Beziehungen, Finanzen, Berufung, Spiritualität/„sinn", Freude),
Ziele (mit Grund, Maßnahmen, Status aktiv/erreicht), Ereignisse, Tagebuch (Seiten mit Text,
Zeichnungen, Fotos), Achtsamkeit (Meditationen, Links, Audio/Video), Backup als JSON,
Cloud-Sync über Supabase.

Der Nutzer ist kein Entwickler. Erkläre Schritte einfach und auf Deutsch.
eWolfe ist **kein Ein-Personen-Projekt**: Die Nutzerin hatte beim Bau große Hilfe (Betreiber: eWolfe GbR). Nie als Werk einer einzelnen
Person beschreiben (auch nicht im Ältestenrat, in Analysen oder Präsentationen); wer zum Team gehört, nicht raten.

## Übergabe – Stand 27.11.2026 (Version 2.23.5 live, gepusht; Supabase-Migration `coach_license` live) – zuerst lesen
- **Zuletzt (2.20.0 → 2.23.5, 16.–21.11.2026):** Freude-Regler, Hunde neben dem Regal, Lady-Broschen neu, Coach-Bereich „Gespräch“, Steckbrief/Termin, Coach-Lizenz, Trophäe/Impulskarte beim Öffnen, Lady-Büsten einheitlich (siehe Versionseinträge). Handoff-Eintrag vom 27.11.2026.
- **Präsentationen (27.11.):** `eWolfe-Präsentationen/intern/` (Use Cases, Gesamt) und `extern/` (CCA-Decks zum Weitergeben), alte Fassungen in `veraltet/`, Bauskript und `bilder/` bleiben oben. Use Cases neu als `intern/2026-11-27-usecase-1…3` (.pptx + PDF, mit Gespräch, Steckbrief, Lizenz, Trophäe beim Öffnen). **Als Nächstes:** Gesamtpräsentation, danach die vier CCA-Decks (nur was die Nutzerin in den Use Cases freigegeben hat).
- **Davor (2.19.0):** Persönlichkeitstest mit sechs Antworten ohne Mitte; alte Ergebnisse/Entwürfe mit fünf bleiben gültig (`steps`). Handoff-Nachtrag vom 16.11.2026.
- **Sitzung 14.–16.11.2026 (2.11.1 → 2.18.1), Kurzfassung – Einzelheiten in den Versionseinträgen unten:** Persönlichkeitsrad rund mit Ring;
  Leiste neu (Persönlichkeit · Lebensrad · Ziele · Bibliothek · Achtsamkeit), Bereiche auf der Lebensrad-Seite; AGS nur noch GFS Didot; Bibliothek
  in echten Größen (Lady 1,72 m, Gentleman 1,90 m, Hunde nach dem Kopf), Plakette auf dem Bücherteil; Tagebuch breiter, mehr Zeilen, Enter, eigener
  Zoom (Tagebuch, Notizbuch, Tracker, Lebensrad), Handy quer scrollbar; Karten/Sticker teilen; **neue Designs „CCA · Dunkel/Hell“** (nur für
  Betreiberinnen, `ewolfe_cca_ok` aus `app_admins`), Kontraste gemessen (`t2180-kontrast.py`).
- **Ordner seit 15.11.2026:** alle Eingänge in `Lebensrad APP/Eingang/Eingang <Datum>`, alle Ausgänge in `Lebensrad APP/Ausgang/` (Themenordner +
  `Ausgang <Datum>`). Übergaben weiter in `…/Claude Code/HandOff/Handoff-Lebensrad-App_001.md` (Eintrag 16.11.2026).
- **CCA-Partnerschaft (16.11.2026):** Präsentationen in `Lebensrad APP/eWolfe-Präsentationen/2026-11-16-cca-1…4` (.pptx + PDF, zum Teilen mit der CCA,
  Mail-Link im Abschlussknopf) und interne Use Cases `2026-11-16-usecase-1…3`, Gesamtpräsentation `2026-11-16-ewolfe-gesamt-v10`. Haltung der
  Nutzerin (Tausch Umbau ↔ dauerhafte Fragen-Lizenz, laufender Betrag mit Sockel, Deep O.C.E.A.N. nur mit Lizenz der CCA, Pilot 2–3 Coaches mit je 5
  Coachees) steht im Gedächtnis (`cca-partnerschaft`). PowerPoint-Skill geändert: Rauten-Aufzählung als Zeichen + Tab, „eWOLFE“ mit kleinem e in
  Versalien (Sicherung `build_deck.py.bak-2026-11-16`). **Nutzerin kommentiert Präsentationen im PDF** – vor jedem Neubau erst die Kommentare auslesen.
- **Offen aus dieser Sitzung:** auf dem iPhone/iPad prüfen (Zoom, Scrollen quer, Didot, CCA); CCA-Bilder (Prompts im `Ausgang/Ausgang 15.11.2026`);
  Fragebogen-Modus für CCA-Fragen und Freischaltung des CCA-Designs für CCA-Mitglieder (erst nach Lizenz); Regal mit Vitrine (`SHELF_SV`) wie
  `SHELF_ROWS2` auf die Bodenmitte prüfen; Gesamt-/Use-Case-Präsentationen nutzen noch die Skill-Schriften (nicht Didot).
- **Neuer Rechner (seit 31.10.2026):** Repo liegt in `~/Documents/GitHub/k9vk58y99f-max.github.io-ewolfe-app-`, Branch `main`, Git-Name
  `k9vk58y99f-max`, E-Mail `k9vk58y99f@privaterelay.appleid.com` (global). **Claude kann von hier nicht pushen** (keine GitHub-Anmeldung im
  Terminal): committen, dann bittet man den Nutzer, in **GitHub Desktop** (liegt auf dem Schreibtisch) auf „Push origin“ zu klicken. Danach prüfen:
  `git fetch` + `APP_VERSION` der Live-Seite per `curl` (Pages braucht ein paar Minuten).
- **Testen:** Python-venv mit Playwright (Chromium + WebKit), Pillow, NumPy, SciPy, OpenCV im Scratchpad der Sitzung (geht mit der Sitzung verloren,
  dann neu anlegen: `python3 -m venv …; pip install playwright pillow numpy scipy opencv-python-headless; python -m playwright install chromium webkit`).
  App über `python3 -m http.server 8765` laden, nicht `file://`. **Immer auch in WebKit (Safari) testen** – der Nutzer arbeitet auf iPad/iPhone,
  mehrere Fehler (Umbruch, Kartengröße, Lebensrad-Text) gab es nur in Safari.
- **Sammelordner** (seit 1.11.2026 in iCloud): `~/Library/Mobile Documents/com~apple~CloudDocs/Claude/Claude Code/Lebensrad APP/` – seit 15.11.2026 liegen alle Eingänge in `Eingang/` (`Eingang/Eingang <Datum> …`, je Tag ein Ordner) und alle Ausgänge in `Ausgang/` (alte Themenordner plus `Ausgang/Ausgang <Datum>`); ältere Pfadangaben „Eingang 24.10.2026“ usw. meinen jetzt `Eingang/Eingang 24.10.2026 …`. Darin außerdem `eWolfe-Skripte/` (Bild-Skripte), `eWolfe-Präsentationen/` (Präsentation, Ordner `veraltet/`), `Skripte (29.10.2026)/` (cutclip, measure …), Eingangsordner mit ChatGPT-Bildern. Übergaben (Handoffs): `…/Claude Code/HandOff/`.
- **Skripte** für Bilder: `Lebensrad APP/eWolfe-Skripte/` (`shoescale.py`, `align2.py`, `shadows.py`, `dresses.py` – siehe 2.2.4/2.2.5 unten).
- **Diese Sitzung erledigt (2.2.0–2.2.5):** eine geführte Seite pro Tag, Umbruch nach 18 Zeilen auch in Safari, schlichtes Papier mit Doppellinie,
  Gewohnheiten-Woche im Tagebuch ohne Klemmbrett, Woche ab Sonntag, Impulskarten klein gespeichert (Ursache „Tagebuch voll“: Safari-PNGs à 1,1–1,6 MB),
  Speicheranzeige, Lady-Eingabefelder verdeckten das Papier, Bilder nicht kopierbar, iPad-Hochformat (Klemmbrett/Cover), Konto-Symbol überall fest,
  neue Lady-Ränge (Die Suchende … Die Lichtgestalt), fünf Lady-Kleider aussortiert, Schuhe auf 1,70 m / Gr. 38, graue Schatten weg, Puppen gleich gestellt.
- **2.3.0 (nach dem KI-Ältestenrat):** Bibliothek „Raum / Schlicht“, Trophäen- und Rang-Meldungen nur noch leise in der Bibliothek,
  Konto löschen in den Einstellungen (Supabase-Funktion `delete_own_account`), Fehler behoben: Bibliothek in A Mystery World auf Deutsch stürzte seit 2.2.3 ab.
  **2.3.1:** schlichtes Regal symmetrisch (Ecken gespiegelt), dort nie eine Pflanze. **2.3.2:** schlichtes Regal stattdessen aus Bücher- und
  Trophäenteil zusammengefügt (perspektivisch richtig), „Schneiderbüste“ statt „Puppe“. **2.3.3:** neues Lady-Regal, neues Gentleman-Papier und -Klemmbrett. **2.3.4:** schlichtes Fach so groß wie das Bücherfach, Lady-Pfosten schmaler. **2.3.5:** Rechte: Zitate, Autos, Schmuck-Ei, Schrift-Lizenzen. **2.3.6:** Osterkörbchen in allen Designs, überall „Osterei“. **2.3.7:** Oster-Hase je Design neben dem Körbchen. **2.3.8:** neues Lady-Regal mit Vitrine (`rt2/sv2-*`), neue Oldtimer `car3`. **2.3.9:** Start am letzten Tab, Monogramm überall, „Erfolge der Woche“, Bereiche-Seiten liniert, Bronze-Symbole auf Papier. **2.4.0:** Lady-Trophäen schweben nicht mehr, Stolz-Frage, Wochen-Rad, Monatsrückblick, Sonntags-Hinweis, kein Hundekopf in AGS. **2.4.1:** Gewohnheiten-Trophäe in 4 Stufen (30/90/150/300 Tage), Gentleman = Bonsai. **2.4.2:** alle Lady-Büsten mit Kupferknauf, neue Kleider Nr. 1 und Nr. 17. **2.4.3:** Lady-Gewohnheiten-Trophäe Rosenstämmchen, Erfolge der Woche teilen, Stille Meditation 7 Min. **2.4.4:** Trophäen entzerrt, Bestandsschutz, „Tage in Folge“ repariert. **2.5.0:** Weihnachtsbaum selbst schmücken, Geschenk mit Stern.
  **Stand 1.11.2026, 20:45: 2.3.6 ist live (gepusht und geprüft).** 2.3.7 (Sticker-Hase neben dem
  Osterkörbchen) ist committet, aber noch nicht gepusht → „Push origin“. **Coach-Teilen Stufe 1** (Lebensräder + Ziele, nur lesen, Einladungscode) gibt es nur als Prototyp außerhalb
  der App: „Lebensrad APP/Coach teilen – Prototyp Stufe 1 (01.11.2026).html“; nicht einbauen, bevor Coaches gefragt sind. Präsentation aktuell: v9. Details: Handoff 01.11.2026, 20:45.
- **KI-Ältestenrat (Skill `ki-aeltestenrat`, persönlich):** Nutzer schickt Fragen gern durch den Rat und will **lange, ausführliche** Antworten
  (alle Rollen ausführlich, App-Analyse mit Zahlen). Ergebnisse dieser Sitzung:
  - Reduzierter Modus → als Schalter gebaut (2.3.0). Übersehenes Argument: Belohnungen können innere Motivation verdrängen.
  - **Preis/Abo (Vorschlag, nicht entschieden):** Abo statt Einmalkauf; Gratis-Kern (Lebensrad, ein Tagebuch, Grundübungen), „eWolfe Plus“
    4,99 €/Monat bzw. 39,99 €/Jahr, Gründungsmitglieder 29 €/Jahr dauerhaft (erste 100). Erst 10–20 Tester vier Wochen kostenlos (Ziel: 4 von 10
    nutzen es danach noch mehrmals pro Woche). Verkauf der App heute nicht sinnvoll (8 Konten, kein Umsatz). Vor dem ersten Euro: Gewerbe/GbR,
    Steuer, Widerruf, Zahlungsanbieter (Stripe/Paddle), Rechte an Zitaten der Impulskarten und an ChatGPT-Bildern prüfen.
  - **Coach-Lizenz (Idee):** Monatspreis je Paket (bis 5 / 15 / 40 Klientinnen, z. B. 19 / 39–49 / 89 €). Wertvoll erst, wenn Klientinnen
    **freiwillig** Lebensrad/Ziele/Gewohnheiten mit dem Coach teilen (Tagebuch immer privat; verträgt sich nur mit E2E, wenn die Klientin aktiv
    teilt; Datenschutz-Regelung nötig). Nach dem Coaching Übergang ins Einzelabo. **Nutzer fragt zuerst 2–3 Coaches** (Würdest du es geben?
    Was müsstest du sehen? Was würdest du zahlen?) – nichts bauen, bis die Antworten da sind.
- **PowerPoint-Skill `ewolfe-powerpoint` (persönlich, außerhalb des Repos):** `~/.claude/skills/ewolfe-powerpoint/`, Aufruf `/ewolfe-powerpoint`
  (Kleinbuchstaben: Claude-Code-Namensregel). Erzeugt bearbeitbare .pptx (16:9) im Markendesign = A Gentleman's Study + EW-Monogramm
  (Navy #0C1226, Leinen #ECE7D8, Bronze #D3B681, Waldgrün #0E4A3A; Noto Serif Display ExtraCondensed Light + Inter), 17 Folientypen aus einer
  JSON-Gliederung (`scripts/build_deck.py`), Prüfung `check_deck.py`, Vorschau `vorschau.py` über Quick Look (qlmanage). Eigene venv mit python-pptx
  im Skill-Ordner. Die vier Schriften sind in `~/Library/Fonts` installiert. Wichtig: python-pptx trägt die Notizvorlage nicht in
  presentation.xml ein (`p:notesMasterIdLst` fehlt) – Keynote/Quick Look hängen dann; `build_deck.py` korrigiert das (`register_notes_master`).
  Keynote-Automation funktionierte nicht (Sandbox + blockierender Dialog) – nicht wieder versuchen. Noch keine echte Präsentation damit gebaut;
  der Nutzer hat den Skill aufgerufen, aber noch kein Material gegeben.
- **Offen / wartet auf den Nutzer:**
  - **Weitere laute Stellen** (nicht angefasst): Impulskarte beim Start, Lob bei Gewohnheiten, Stimmungsvergleich, Lebensrad-Erinnerung.
  - **Ränge entzerrt (2.7.0/2.7.1):** gebaut und getestet (`t270.py`, `t270b.py`), noch nicht auf dem iPad angesehen. Regal mit Vitrine bleibt an Rang 6
    (nach 2 Jahren) – Entscheidung der Nutzerin, „wenn alle Trophäen Platz haben“: geprüft, sie haben (2.7.1).
  - **Erfolge der Woche neu (2.8.0):** gebaut und getestet (`t280.py`), auf dem iPad noch nicht angesehen. Entschieden (8.11.): keine Fortsetzungsseite – ein volles
    Feld nimmt einfach nichts mehr an. Text seit 2.9.0 „besonders stolz“ (Entscheidung der Nutzerin).
  - **Notizbücher (2.9.0):** gebaut und getestet (`t290.py`), auf dem iPad noch nicht angesehen. Offen: soll das Buch selbst (Rücken/Cover) ein Datum tragen?
  - **Lady-Papier und -Klemmbrett schlichter:** eingebaut in 2.9.1 (Variante A, kleine Rosenknospen), auf dem iPad noch nicht angesehen.
  - **Notizbücher anders aussehen lassen:** bisher nur niedriger im Regal (2.9.1). Prompts für eigene Cover/Rücken (je Design 3 Farben × hoch/quer/Rücken; Gentleman
    Halbleder mit Marmorpapier, Lady geblümter Baumwollstoff mit Leinenschild, Mystery Pergament/Low-Poly mit kleinem Mond; alle mit Gummiband, kein Lotus) in
    „Lebensrad APP/Ausgang/18 Notizbücher – Cover und Buchrücken – alle Designs“. Wenn die Bilder kommen: eigene Liste der Notizbuch-Farben (statt `TB_COVERS`) für
    `tbCoverUrl`/`tbSpineHtml`/Einstellungen, wenn `tbIsNotes`.
  - **Coach-Teilen Stufe 1 gebaut (2.10.0, 13.11.):** Betreiberin (isabel.capek@gmx.de) ist in `app_admins` eingetragen (13.11.). Noch offen: echter Test mit
    zwei Konten auf dem iPad, Bezahlung (Stripe/Paddle), Datenschutz anwaltlich prüfen. Frühere Planung:
  - **Coach-Teilen als nächster großer Schritt (Wunsch der Nutzerin 8.11.):** Pakete bis 5/10/20 Klientinnen mit Code, Preis je Klientin erst über, dann gleich,
    dann unter dem Einzelabo (Vorschlag 29/49/79 € im Monat). Dazu Idee „Fragen-Kauf“ (Fragen der Coaches als Paket für das Lebensrad alle 1–3 Monate). Erst planen
    und der Nutzerin zeigen; vorher fragen, ob die Coaches geantwortet haben (Abmachung aus dem Ältestenrat). Details im Handoff vom 08.11.2026.
  - **Speicher in IndexedDB (2.6.0):** gebaut und getestet (`t260.py`), auf dem iPad von der Nutzerin geprüft: alle Daten da. localStorage bleibt Sicherung,
    solange die Daten unter 3,5 MB sind. Später, wenn es sich bewährt hat: entscheiden, ob die Kopie in localStorage ganz wegfallen soll.
  - **Weihnachtsbaum (2.5.0):** gebaut. Offen: was ab dem 2. Jahr im Geschenk liegt (heute: ab dem 2. Jahr kein Geschenk, der Stern liegt bei der Deko).
  - **Designs trennen:** Vorschlag „jedes Tagebuch merkt sich das Design, in dem es angelegt wurde“ (Cover/Papier bleiben) – noch keine Entscheidung.
  - Datenschutz-Liste weiter unten („Noch offen (Datenschutz)“).
- **Arbeitsweise mit dem Nutzer:** Wünsche kommen oft mehrere auf einmal und mitten in der Arbeit – alle aufnehmen, nacheinander erledigen.
  Vor dem Einbau von Bildern Vorher/Nachher zeigen; bei Bildbearbeitung genau hinschauen (Schleifen, Ränder, Schatten). Nichts hochladen ohne Ja.

## Aufbau
- **Alles steckt in einer Datei: `index.html`** (HTML, CSS und JavaScript, keine Build-Schritte,
  keine externen Bibliotheken). **Schriften seit 1.92.0 lokal** in `fonts/` (`fonts/fonts.css` + woff2, nur Latein/Latein erweitert:
  Inter, Marcellus, Noto Serif Display schmal, Caveat, Cormorant Garamond, Jost) – keine Verbindung mehr zu Google (Datenschutz). Neue Schrift: woff2 von
  Google laden, `@font-face` in `fonts/fonts.css` ergänzen, nie wieder fonts.googleapis.com einbinden. Zusatzdateien: Audios im Ordner `audio/` und die Bilder der
  Achtsamkeits-Übungen im Ordner `img/` (seit 1.52.0, siehe unten).
- Bilder der Übungen (seit 1.52.0): Papier-Bilder des Nutzers, freigestellt (transparenter Hintergrund) als WebP in `img/`:
  `lotus` (neuer Blauer Lotus, Bild der Box-Breathing-Karte und Sticker, seit 1.58.1), `lotus1-3` (Knospe, halb, offen), `cherry1-6` (Knospen → volle Blüte), `stones`, `heart`, `bowl`. `imgPic(datei)` packt
  ein Bild in ein kleines SVG (Karten, Player). `lotusPictureSvg`/`blossomPictureSvg`/`stonesPictureSvg`/`heartsPictureSvg`/
  `bowlPictureSvg` liefern jetzt diese Bilder (Karten, Player). Die Atem-Animation dagegen ist gezeichnet, damit sich die
  Blätter fließend bewegen (bloßes Überblenden der Bilder gefiel nicht). Box Breathing: der ursprüngliche gezeichnete
  Lotus (`lotusMarkup`); ein Origami-Umbau (1.52.1) gefiel nicht und wurde in 1.54.1 zurückgenommen. Für einen Lotus in
  der Qualität der Bilder braucht es ein Video vom Aufblühen (wie beim Kirschzweig).
- Box Breathing (seit 1.59.0): neuer Blauer Lotus aus den 20 Bildern des Nutzers (Raster `images/52`): Bilder 10–16
  (Knospe → offen), gemeinsame Seerosenblätter aus einem Knospenbild (Blüte und dunkles Kelchblatt darunter entfernt und
  übermalt, cv2.inpaint), Blüte 20 px (von 560) höher, Zwischenbilder per optischem Fluss: 25 Bilder `img/lotus-v/00…24`.
  Hintergrund: Papier-Wasser `img/water.webp` statt des gezeichneten Sees (Ringe ausgeblendet). Gleicher Mechanismus wie
  4-7-8 (`BREATH_FRAMES`, `breathLotusSet`). Werkzeuge: Python-venv mit Pillow, NumPy, OpenCV im Scratchpad.
- 4-7-8 (seit 1.53.0): Kirschzweig aus dem Video des Nutzers (`IMG_1031.mov`, 512 px, 30 fps): das Stück 1,67–3,33 s, in dem die
  Knospen aufgehen, als 26 Einzelbilder in `img/cherry-v/00…25.webp`, seit 1.54.0 freigestellt vor dem blauen Himmel
  (Durchsichtigkeit beim Überblenden gegen das erste/letzte Bild gerechnet, äußerster Pixelrand weggeschnitten). `breathLotusSet` läuft gleichmäßig durch die Phase: 4 s einatmen = Bild 0→25, 7 s halten = offen,
  8 s ausatmen = zurück; zwei Bilder übereinander, das nächste wird eingeblendet (`CHERRY_FRAMES`, `cherryFrameUrl`,
  `cherryPreload`). Einzelbilder aus Videos: kleines Swift-Werkzeug mit AVAssetImageGenerator (ffmpeg ist nicht installiert).
  Die Knospe unten in der Mitte (links neben der unteren rechten Blüte) bleibt in allen Bildern wie im ersten Bild
  (dort machte das Video aus einer Knospe zwei und ließ lose Blütenblätter liegen; Ausschnitt mit weichem Rand ersetzt).
  Die Zitrone ist weiterhin gezeichnet (`lemonMarkup`). Neue Bilder freistellen: Hintergrund ist ein gleichmäßiges
  Dunkelblau, per Farbabstand zum Rand-Median entfernen, weiche Schatten nur nahe am Motiv behalten.
- Eingebaute Meditationen mit Audio (`builtIn:true` in `DEFAULT_MEDITATIONEN`, Feld `audio` = Pfad zur Datei,
  z. B. „Lemonmeditation" → `audio/lemonmeditation.m4a`, die erste Aufnahme mit ihrer ursprünglichen Musik; die überarbeitete Fassung `audio/lemonmeditation_v2.m4a` liegt für später bereit) werden per `ensureBuiltInMeditations()` bei allen
  Nutzern ergänzt und aktuell gehalten. Sie lassen sich nicht löschen und kosten keinen App-Speicher.
  Ihre Einleitung steht zweisprachig im `I18N` (Feld `notesKey`, z. B. `mediLemonNote`).
  „Box Breathing" (`seed-box`, Feld `tool:'box'`) öffnet eine geführte Atemübung (`breathOpen()`, Fenster
  `#breath-modal`: Punkt wandert ums Quadrat, je 4 s ein/halten/aus/halten; in der Mitte ein Blauer Lotus
  (Seerose von oben, Blau-Violett: außen dunkel, innen hell, gelbe Mitte, auf grünen Seerosenblättern), der sich beim Einatmen öffnet und
  beim Ausatmen schließt: Zeichnung `lotusMarkup(prefix, offen)`, Bewegung `lotusApply()`, Farben `LOTUS_RINGS`/`LOTUS_LEAF`; leichte Abweichungen je
  Blütenblatt über `lotusPetalVar()`). Darunter ein See in Türkis/Hellblau (`lakeWater`) mit breiten, weichen
  Lichtringen (`#breath-ripples`, in `breathFrame()` bewegt); Punkt, Zahl und „Beenden" in Lila (#6d4aff).
  Dazu Handpan-Musik, live im Browser erzeugt (Web Audio, `hpStart()`/`hpStop()`, D-Kurd-Skala, festes Stück
  `hpPiece()` mit 38 Atemrunden = 608 s: fließende Arpeggien, ein Akkord je Atemphase, Ein-/Ausatem-Geräusche
  aus gefiltertem Rauschen (`hpBreath()`), weicher Übergang beim Neustart). Stummschalten
  wird je Gerät gemerkt (`ewolfe_breath_music`). Spielt auf dem iPhone auch im Lautlos-Modus
  (`navigator.audioSession` bzw. stilles <audio>-Element).
- Achtsamkeit (seit 1.30.0): eingebaute Übungen als Karten mit Bild + Titel (`mediToggleCard()`), aufgeklappt
  Text + gleicher „Starten"-Knopf. Bilder als SVG: `lotusPictureSvg()` (derselbe Lotus, offen), `lemonPictureSvg()` (ohne Schein; Zeichnung in `lemonMarkup()`).
  Im Player liegt die Zitrone auf einem hellblauen Quadrat wie beim Box Breathing, mit diagonalem Strich und Farbverlauf
  wie beim App-Icon (`lemonPlayerSvg()`). Lemonmeditation
  spielt im Fenster `#medi-player-modal` (`mediPlayerOpen()`). Das Formular zum Hinzufügen ist eingeklappt
  (`mediShowForm()`), mit „Abbrechen".
- Längere Texte zu einer Übung (seit 1.51.0, `MEDI_INFO_KEYS` → `mediBoxInfo`, `ex478Info` im `I18N`: Einleitung,
  Schritte, „Gut zu wissen"): stehen aufklappbar unter „Starten" (`mediInfoHtml()`, `mediToggleInfo()`). Nur beim
  allerersten Öffnen einer Karte auf einem Gerät stehen sie offen (Merker `ewolfe_medi_info_seen`), danach eingeklappt.
- Achtsamkeit 2.0 (seit 1.38.0, Abschnitt „Achtsamkeit 2.0“ im Code): weitere eingebaute Übungen (`MEDI_ORDER`):
  4-7-8-Atmung (`breathOpen('b478')`, gleiches Fenster wie Box Breathing, aber statt des Sees ein blauer Himmel mit
  Wolken (`.breath-sky`, der Zweig wird am Quadrat abgeschnitten über `#breath-clip`); Blüten öffnen sich höchstens zu 90 %
  (`BLOSSOM_MAX_OPEN`)
  und mit einem Kirschzweig statt des Lotus (`blossomMarkup()`/`blossomApply()`, nach einem Foto des Nutzers):
  schlanker dunkler Zweig diagonal, zartrosa Blüten nur von oben (zwei ganz leicht schräg), große Blüte in der Mitte,
  kleine Gruppen geschlossener Knospen (`budTop`: prall eiförmig, matt, rotbrauner Kelch, zeigt vom Zweig weg über
  `awayAngle`), keine Blätter; ein Ästchen läuft von der Mitte nach rechts unten zu einer weiteren Blüte; der ganze Zweig ist nach links unten
  verschoben (`SHIFT`), oben rechts eine Zweigspitze mit Blüte und Knospen; `blossomMarkup(P, open, {labels:true})`
  nummeriert die Knospen mit festen Nummern (`num`; `labels:[…]` zeigt nur bestimmte); jede Blüte/Knospe hängt an
  einem kurzen braunen Stiel zum nächsten Zweigpunkt (`stalkTo`), Ästchen beginnen exakt auf dem Ast (`TW`); alle
  Blüten im Farbton `pt` mit Glanz, heller Randkante und feinen Adern; Papier-Stil wie der Lotus. Blüten öffnen sich aus runden Knospen (`.lt-bud`), leicht versetzt (`lag`). Sieben „späte“ (`late:1`,
  `data-late`, `blossomLateOpen()`) beginnen erst, wenn die anderen halb offen sind, und sind am Ende halb offen: nach
  dem Einatmen drei Stadien (offen, halb offen, Knospe). Ein Katalog-/Auswahl-
  Verfahren mit Stellen A–H wurde ausprobiert und wieder entfernt; Musik je Rhythmus `hpPiece(key)`), 5-4-3-2-1 (`groundOpen()`), Dankbarkeit am Abend (`gratOpen()`, auf Wunsch ins Tagebuch dieses
  Jahres: `gratToDiary()`), Stille Meditation (`timerOpen()`, Gong `hpGong()`, Musik „calm“ ohne Atemgeräusche).
  Start immer über `mediRun(id)`: Stimmung vorher (`moodAsk()`), Übung, beim Schließen (`achSessionEnd()` aus
  `closeModal`, seit 1.72.1 auch beim Tippen daneben und beim Seitenwechsel) „erledigt“ (ab 30 s) und Stimmung nachher;
  erst danach der Vergleich vorher → jetzt mit Gesichtern und einem Satz (`moodCompare()`). Alles steht in `state.achtsamkeit.log` (wird synchronisiert,
  Zusammenführen nach `id` in `mergeBackupInto`). Oben auf der Seite: Impuls für den niedrigsten Bereich
  (`impulses` im `I18N`), „Tage in Folge“ (`achStreak()`) und „Tägliche Erinnerung“ (`remindAdd()`: .ics-Datei mit
  täglichem Termin für den eigenen Kalender, kein Server nötig). Unten: Auswertung der Stimmung (`achMoodHtml()`).
  Papier-Stil wie der Lotus: jede Lage (Blätter, Schale, helles Fruchtfleisch, Spalten …) eine eigene Gruppe mit weichem
  Schlagschatten (`feDropShadow`); so auch Zitrone (`lemonMarkup()`, Spalten mit kleinen Saftzellen) und Kirschzweig (4-7-8). Dankbarkeit zeigt zwei Origami-Herzen
  übereinander, jedes aus einem gefalteten Papier (`heartsPictureSvg()`/`origamiHeart()`, beide Hälften gleich
  gefaltet, sanfte Farbstufen); weitere Herzformen zur Auswahl in `heartShapeSvg(kind)`
  (round, slim, origami, petals, plump). Ein Glas voller Glücksmomente (`jarPictureSvg()`) liegt als Alternative bereit. Weitere Bilder (Verläufe, Blätter mit Adern: `natLeaf()`, die Adern sind per clipPath auf die Blattform zugeschnitten): Mond (für eigene Übungen), Lavendel
  (für einen späteren Body-Scan), Bachkiesel mit Keimling (5-4-3-2-1: `stonesPictureSvg()`, Kieselform `pebblePath()`, jeder Kiesel drei flache Papierlagen in den Blau-Violett-Tönen des Lotus, Vorschlag „K2“), Klangschale auf Kissen mit Klöppel, Klang als zwei mintgrüne Papier-Sicheln (Stille: `bowlPictureSvg()`, flache Papierlagen ohne Glanz, Vorschlag „S3“).
  Der Body-Scan mit Computerstimme wurde in 1.38.2 wieder entfernt (`RETIRED_BUILTINS` nimmt ihn aus allen Listen);
  er soll später mit einer eigenen Aufnahme zurückkommen (wie die Lemonmeditation, Audio im Ordner `audio/`). Eigene Übungen sind
  Karten mit wählbarem Bild (`MEDI_ICONS`/`ownPictureSvg()`, Feld `icon`).
- Sprachwahl beim allerersten Öffnen eines neuen Geräts im Anmeldefenster (`syncNeedsLangPick()`,
  Merker `ewolfe_lang_chosen`).
- Symbole: eigene Linien-Icons statt Emojis über `ico(name)` / `UI_ICONS` (Tagebuch, Löschen …).
- Fenster (`.modal-backdrop` ohne `.page-modal`) liegen immer über den Seiten (z-index 110 statt 100).
- Hauptfarbe (seit 1.33.0): Mintgrün `#58d48f` (rgba 88,212,143) statt des früheren Türkis `#33e6c4`.
  Die CSS-Variable heißt weiterhin `--ew-turquoise`.
- Ziele-Seite: Hinweis unter der Überschrift (`goalsSub`: bis zu 5 Ziele je Bereich, kleine, mittlere, höchstens ein
  langfristiges). Die Tabellen laufen dort von Rand zu Rand; jede Bereichsspalte ist so breit, dass die nächste
  rechts gerade noch hereinschaut (`#goals-page … col.col-area`, Breite über `cqw`).
- Lebensräder vergleichen: Nach „Anzeigen" endet der Auswahlmodus automatisch (Rahmen verschwinden).
- Nur drei Textgrößen (seit 1.34.0, Variablen `--fs-h` 22px, `--fs-sub` 17px, `--fs-text` 15px, Block „Three text sizes
  only" am Ende des CSS): Überschriften groß und weiß, Unterüberschriften kleiner und grün, sonst normaler Text in weiß.
  Ausnahmen: Beschriftung der unteren Leiste, Versionszeile, Atemzähler, die Tagebuchseiten selbst.
- Lebensräder (seit 1.36.0): statt Wörtern Symbole je Bereich (`AREA_ICONS`/`areaIco()`: Gesundheit Herzschlag,
  Beziehungen Herz, Finanzen steigender Chart, Berufung Kompass, Spiritualität Lotus) mit Prozentwert daneben
  (`wheelLabelsSvg()`, Platzierung `wheelLabelsFit()`, Tippflächen `wheelLabBox()`). Größe aus der angezeigten Breite:
  Symbol 26px, Zahl 15px darunter (seit 1.37.0). Größe des Rads und Höhe der Zeichnung werden je Rad aus der
  angezeigten Breite berechnet (`wheelGeo()`/`wheelGeoFor()` setzen `CX`, `CY`, `MAXR`). Die Symbole stehen auch auf
  der Seite Lebensbereiche, in den Kopfzeilen der Ziele-Tabellen und auf der Bewertungsseite.
- „Neues Lebensrad erstellen" hat ein ✕ (`#eval-close-btn`), außer beim allerersten Lebensrad.
- Vergleich: nur das neueste Rad gefüllt, ältere als Linien darüber (Mintgrün und Gelb, beide durchgezogen) mit Punkten;
  an jedem Bereich der neueste Wert und die Veränderung seit dem ältesten verglichenen Rad (+ grün / − rot).
  Das Fenster reicht fast bis oben; darunter ein Satz, je zehn Varianten (`cmpUpV`/`cmpUp1V`/`cmpUpAllV`, bei Rückschritten `cmpDownV`, sonst `cmpSameV`); welche, hängt von den verglichenen Rädern ab (gleicher Vergleich = gleicher Satz).
- Tagebuch (seit 1.37.0): Werkzeuge → „Lebensrad einfügen" (`tbInsertWheel()`, Bild als SVG `wheelPictureSvg()`,
  verschieben/vergrößern/löschen wie Fotos). „Neue Seite ▾ → Lebensbereiche" legt eine Seite mit fünf Feldern an
  (`page.bereiche = { bereich: Text }`, je Feld Symbol + Name als kleine Überschrift; ein volles Feld nimmt nichts mehr an).
  Beim Zusammenführen und Zählen beschriebener Seiten zählt dieser Text mit (`tbAreaTextLen()`).
- Ränder (seit 1.36.0): Seiten 14px seitlich, Karten auf der Startseite 10px, Ziele-Tabellen mit schmalem Rand (8px).
- Tagebuch-Titelblatt: Das Buch füllt den Platz, nichts scrollt (`.tb-body-cover`). Antippen des Titelblatts schlägt
  das Tagebuch auf (`.tb-cover-tap`); keine eigenen Knöpfe mehr (Bibliothek oben links in der Kopfzeile). Nur bei neuen
  Tagebüchern liegt das Zahnrad auf dem Buch. Schrift der ganzen App: Inter (Caveat nur für Handschrift im Tagebuch).
- Fotos im Tagebuch: antippen → Rahmen, roter Löschknopf (mit Rückfrage) und grüner Griff unten rechts zum Vergrößern/
  Verkleinern (`.tb-img-box`, `tbSelImg`, `tbSelectImg()`); Verschieben wie bisher. Breite bleibt in `wPct` gespeichert.
- Veröffentlicht über **GitHub Pages** aus diesem Repository (Branch `main`, Ordner `/`):
  https://k9vk58y99f-max.github.io/k9vk58y99f-max.github.io-ewolfe-app-/
- Ein Commit + Push auf `main` ist die Veröffentlichung; nach 1–2 Minuten ist es live.
- Bei jeder Änderung `APP_VERSION` erhöhen (aktuell `2.25.0`) und `APP_BUILD` anpassen.
  Die Version steht unten in der App.

## Neu seit 1.55.0 (iPad, Wischen, Tagebuch, Sticker, Impulskarten)
- **Volle Breite** auf Tablet/Rechner: `.page-modal > .modal` ohne Breitenbegrenzung; Tagebuch-Bibliothek und Titelblatt groß.
  Die Tagebuchseite wächst als Ganzes (`tbSizeVars()`: `--tb-page-w` = Fensterbreite − 24 px, höchstens 1200; `--tbk` =
  Breite/560; Schrift, Zeilen, Ränder, Linien/Karos/Punkte und Lebensbereiche-Seite rechnen mit `--tbk`). Dadurch passt auf
  jede Seite genau gleich viel Text wie bei 560 px, es wird nichts neu umbrochen. Handys (< 640 px) bleiben wie bisher.
- **Seiten ziehen** (seit 1.65.0, `swipeDragStart/Move/End`): die neue Seite folgt dem Finger und schiebt sich über die alte
  (`.swipe-top`/`.swipe-under`), zurück zum Lebensrad wird die Seite weggezogen; ab ¼ Breite oder schnellem Wisch rastet sie ein.
- **Wischen** (`NAV_ORDER`, `swipeGo()`, `swipeInit`): links/rechts = nächste/vorige Seite der Leiste, an den Enden Schluss;
  am Rechner seitliches Scrollen mit zwei Fingern. Seitlich scrollbare Tabellen (Ziele) scrollen zuerst (`swipeScrollsX`).
  Tagebuch: Titelblatt links = Buch öffnen, rechts = zurück zu Ziele; im Buch nur im Ansichtsmodus (blättert Tagebuchseiten),
  beim Schreiben nichts. Fenster über den Seiten blockieren es (`swipeBlocked`).
- Startseite: „Ziele bearbeiten“ entfernt, „Frühere Lebensräder“ direkt unter „Neues Lebensrad erstellen“.
- **Tagebuch**: „Jetzt schreiben“ steht seit 1.58.0 in den Tagebuch-Einstellungen (`.tb-start-btn`), nicht mehr unter dem
  Titelblatt; das Buch öffnet immer auf der letzten Seite; auf Tablets ist die Seite so groß, dass sie hochkant ganz passt; Tipp auf die Seitenzahl öffnet die Seitenwahl
  (`tbPagePickHtml`, `tbGoToPage`); Seitentyp „Lebensbereiche“ in den Einstellungen (`defaultPageType = 'areas'`, neue Seiten
  bekommen dann die fünf Felder; Text, der auf die nächste Seite überläuft, bleibt normale Seite: `tbTextType`).
  Text aus der Achtsamkeit (Dankbarkeit, Impulskarte) beginnt unterhalb des tiefsten Bildes der Seite (`tbAppendBlock`).
- **Sticker** (so heißen die Bilder der Übungen jetzt): im Werkzeug-Menü „Sticker“ (`TB_STICKERS`, `tbInsertSticker`):
  Lotus, Zitrone, Kirschzweig, Steinturm, die zwei gefalteten Herzen (das neue Papierherz gehört zur Dankbarkeit), Klangschale,
  Blatt. Auf der Seite ohne Fotoschatten (`sticker:true`, Klasse `is-sticker`).
- **Impulskarten** (`IMPULSE_CARDS`, 40 Karten, 8 je Bereich, eigene Sätze und kurze Zitate mit Namen, de/en): Knopf
  „Impulskarte ziehen“ oben auf der Achtsamkeits-Seite (ersetzt die alte Impulszeile), einmal am Tag beim Start als Karte
  (`maybeShowImpulseCard`, Merker `ewolfe_impulse_day`), nur per Knopf zu schließen; „Ins Tagebuch“ legt Bild + Spruch auf
  eine Seite. Seit 1.58.0: Karte ohne Rahmenfenster (Format 5:7, `impulseCardHtml`), Startkarte schließt per Antippen, auf der
  Achtsamkeits-Seite: daneben tippen schließt, zur Seite wischen zieht eine neue (`impulseNext`), kleines Buch unten rechts
  überträgt die ganze Karte als Bild ins Tagebuch (`impulseCardSvg`). Oben auf der Achtsamkeits-Seite eine Mini-Karte (die
  zuletzt gezogene, `impulseLast`) mit Text daneben. Platzhalter-Bilder sind ältere Zeichnungen (`IMPULSE_PH`, `img:'ph0…7'`),
  nicht die Bilder der Übungen. Bilder sind noch Platzhalter (`IMPULSE_PLACEHOLDER = true`, roter Schriftzug); echte Bilder: Feld `img` je Karte
  setzen (Datei in `img/`) und `IMPULSE_PLACEHOLDER` auf `false`.

## Bücherregal, mehrere Tagebücher, Trophäen (seit 1.60.0)
- Mehrere Tagebücher pro Jahr ohne Grenze: Schlüssel in `state.tagebuch.jahre` = "2026", "2026/2", … (`tbBookKeys`,
  `tbLatestBook`, `tbNewBook`, `tbNewBookAsk`). Jedes Buch hoch- oder querformatig (`diary.format`, `tbIsLand`; Querseite 4:3,
  Klasse `tb-land-page`, `--tb-page-wl`/`--tbk-l` auf Basis 746 px; Seitenumbruch misst im Format des Buchs: `tbMeasureLand`).
  Dankbarkeit/Impulskarten gehen ins neueste Buch des Jahres. Das Zahnrad liegt jetzt immer auf dem Titelblatt.
- Bibliothek = Holzregal (`tbRenderLibrary`, `tbSpineHtml`): Buchrücken (Breite nach Seitenzahl), Platz mit Plus = neues Buch,
  darunter Trophäen-Böden (je Reihe ein Brett). Tablet größer (`tbShelfScale`).
- Trophäen (`trophyDefs`/`trophyList`, aus vorhandenen Daten berechnet, zählen rückwirkend, auf allen Geräten gleich): Übungen
  1/5/10/25/50/100 (Kugeln), je Übung 10× unter Glasglocke (Dankbarkeit 7×), Tage in Folge 3/5/7/14/30/100 (Kristalle, wachsen; Stufen seit 2.4.4 neu, siehe dort),
  Lebensräder 1/5/10, +10 in einem Bereich, alle Bereiche besser, Ziele 1/5/10, Tagebuchseiten 1/10/50/100, erste Dankbarkeit.
  Neue erscheinen einmal groß (`trophyCheck`, Merker `ewolfe_trophies_seen`; beim allerersten Mal werden alle still einsortiert).
  Seit 1.60.0 Bilder des Nutzers (`kind:'img'`, Dateien in `img/`): Regal `shelf.webp` mit fünf Fächern (`SHELF_X`/`SHELF_ROWS`,
  Bücher hinten, Trophäen etwas weiter vorne), Übungen = farbige Kristalle (`crystal-mint…gold`), Tage in Folge = wachsender
  Kristall (`crystal-1…6`), Box/4-7-8 = Glasglocken in 3 Stufen (`trophy-lotus-1…3`, `trophy-cherry-1…3`, nach 3/10/25),
  Lebensräder/Ziele/Seiten/Dankbarkeit = Orbs (violett/gold/blau/rosa, wachsen), +10 = grüner, alle Bereiche = Regenbogen-Orb.
  Von wachsenden Trophäen (`group`) steht nur die höchste Stufe im Regal (`trophyShelf`). Seit 1.67.0 zählt für Trophäen alles höchstens einmal am Tag (`oncePerDay`; Übungen je Übung und Tag). Seit 1.66.0 Knopf „Ins Tagebuch“ in der großen Trophäen-Ansicht (`trophyToDiary`: Bild + Datum, Titel, Text); im
  Tagebuch stehen Trophäen seit 1.74.2 auf einer kleinen nachtblauen Karte mit Goldrand (`tbIsTrophyImg`, `.is-trophy`),
  weil die Freisteller (Glas, Glanz) auf weißem Papier dunkle Ränder zeigen.

- Seite **Lebensbereiche** (seit 1.26.0, ganz links in der Leiste, Beschriftung „Bereiche"): erklärt die fünf
  Bereiche und wie das Lebensrad funktioniert (`renderAreasPage()`, Texte `areasText` usw. im `I18N`). Sie öffnet
  sich einmal von selbst (`maybeShowAreasIntro()`, Merker `ewolfe_areas_seen_v1` je Gerät): für Neue nach der
  Anmeldung als Startseite (Knopf „Erstes Lebensrad erstellen"), für alle anderen einmal nach dem Update
  (ohne Knopf: wer schon ein Lebensrad hat, sieht keinen Knopf). Unter „Neues Lebensrad erstellen" gibt es „Ziele bearbeiten".
- Aufbau (seit 1.20.0): Leiste am unteren Rand (`#bottom-nav`) mit vier Seiten: **Lebensrad** (Startseite:
  Rad, Knopf „Neues Lebensrad erstellen" → Bewertungsseite `#eval-modal`, darunter „Frühere Lebensräder" mit
  Vergleichen und Löschen), **Ziele** (`#goals-page`: Ziele, erreichte Ziele, Ereignisse im Überblick),
  **Tagebuch**, **Achtsamkeit**. Seiten haben kein ✕; gewechselt wird über die Leiste (`navGo()`/`navSync()`).
  Zoomen nur im Tagebuch. Tippen aufs App-Icon oben links spielt die Animation (`replayIntro()`).
- Oben rechts das Konto-Symbol (`#sync-btn`) → „Einstellungen" (`#settings-modal`): Mitteilungen, Konto &
  Cloud-Sync, Sprache, Backup. Der türkise Punkt erscheint nur bei Mitteilungen (`appNotes()`): neue
  App-Version (`checkForUpdate()` liest `APP_VERSION` der veröffentlichten Seite, „Jetzt aktualisieren")
  oder Sync-Fehler.
- Gelöschte Lebensräder: Grabstein `b:<bereich>:<ts>` in `state.geloescht`.
- `STORE_KEY = 'ewolfe_data_v1'`: der gesamte App-Stand liegt als ein Objekt `state` in localStorage.
  Felder: `bewertungen`, `ziele`, `ereignisse`, `meditationen`, `tagebuch.jahre`, `settings`.
- `saveState()` speichert lokal, rendert die Übersichtstabellen und stößt den Sync an.
- `AREAS = ['gesundheit','beziehungen','finanzen','berufung','sinn','freude']` (Freude seit 1.77.0)
- Texte: Objekt `I18N` mit `de` und `en`; neue Texte immer in beiden Sprachen anlegen
  (in englischen Texten keine Apostrophe in einfach gequoteten Strings ohne Escape).
- Dialoge: `uiDialog()`, `uiConfirm()`, `uiNotice()` statt `alert`/`confirm`.
- Backup: `exportBackup()`, `importBackupFile()`, `mergeBackupInto(cur, inc)` (Vereinigung,
  löscht nie etwas). Beim Import mit „Ersetzen" bleibt ein volleres Tagebuch automatisch erhalten.
- Tagebuch-Bedienung (seit 1.23.0): Seitenpfeile „‹ 2/5 ›" in der Kopfzeile (`tbPageNavHtml()`), Werkzeuge
  über den runden türkisen Knopf unten rechts (`tbToolsHtml()`, Menü: Schreiben mit Pfeil → Druck-/
  Handschrift, Zeichnen, Radierer, Neue Seite ▾, Seiten, Seitenansicht ▾ Leer/Liniert/Kariert/Gepunktet).
  Seite löschen: runder Knopf unten links (`.tb-del-fab`). Auf dem Blatt selbst nur noch „Bild".
- Tagebuch-Einstellungen (Titel, Farbe, Material, Schrift, Seitentyp, Coverbild) als Pop-up
  (`tbCoverSettingsHtml()`): auf dem Titelblatt per Zahnrad nur, solange das Tagebuch neu ist
  (`tbCoverSetupOpen()`, `diary.setupDone` wird beim ersten Aufschlagen gesetzt), sonst über das Zahnrad
  am Buch in der Bibliothek (`tbEditYearCover()`). Die Seitengröße NICHT von der Bildschirmhöhe abhängig machen: der Seitenumbruch
  misst an der Seitengröße und würde sonst bestehende Seiten neu umbrechen.
- Tagebuch: immer einseitige Ansicht (`tbIsSpread()` liefert `false`), Seitenumbruch über
  `tbHandleOverflow()` / `tbRepaginateDiary()`. Bilder werden in Prozent der Seite gespeichert
  (`xPct`, `yPct`, `wPct`).
- Speicherplatz: localStorage ca. 5 MB. Fotos werden verkleinert (`shrinkImageFile`,
  `shrinkStoredImages`). Audio/Video-Anhänge prüfen den tatsächlich freien Platz.

## Cloud-Sync (Supabase)
- Projekt „ewolfe", Ref `egoeosnqzrzikbwwoouo`, Region eu-central-1 (Frankfurt), kostenloser Plan.
- Tabelle `public.user_data`: `user_id` (uuid, PK, verweist auf auth.users), `data` (jsonb, ganzer
  App-Stand ohne `settings`), `revision` (bigint), `updated_at`.
  Row-Level-Security: jede Person liest/schreibt nur ihre eigene Zeile; `anon` hat keinen Zugriff.
  Ein Trigger erhöht `revision` und setzt `updated_at` bei jedem Update.
- Login per E-Mail + Passwort, „Confirm email" ist im Dashboard ausgeschaltet.
- **Anmeldung ist Pflicht** (seit 1.15.0): Ohne Sitzung wird das Sync-Fenster nach der Intro-Animation
  zur nicht schließbaren Sperre (`syncShowGate()`, CSS-Klasse `gate`). Neues Gerät → „Konto erstellen",
  Gerät mit früherer Anmeldung (`ewolfe_last_email` bzw. Sync-Meta) → „Anmelden" mit vorausgefüllter
  E-Mail. Auch nach Abmelden oder abgelaufener Sitzung erscheint die Sperre. Ohne Internet kann man
  sich nicht neu anmelden (bewusst so gewünscht).
- **Passwort vergessen** (seit 1.16.0): „Passwort vergessen?" im Anmeldefenster → `POST /auth/v1/recover`
  mit `redirect_to` = App-Adresse. Der Mail-Link führt zurück mit `#access_token=…&type=recovery`;
  `syncHandleAuthLink()` liest das aus, entfernt es aus der Adresse, meldet an und verlangt ein neues
  Passwort (`syncSaveNewPassword()` → `PUT /auth/v1/user`). Abgelaufener Link → Hinweis im Fenster.
  Achtung: Ohne eigenen SMTP-Server verschickt Supabase Mails nur an Mitglieder des Supabase-Teams
  und nur wenige pro Stunde. Für echte Nutzer muss im Dashboard ein eigener SMTP-Dienst eingetragen werden.
  Site URL im Dashboard = die GitHub-Pages-Adresse oben (bei Adresswechsel anpassen!).
- Im Code: Abschnitt „Cloud-Sync (Supabase)", ohne Bibliothek direkt per `fetch` gegen
  `/auth/v1/...` und `/rest/v1/user_data`. Der Schlüssel im Code ist der öffentliche
  „publishable" Key, das ist so gewollt. Niemals einen geheimen Schlüssel in die Datei schreiben.
- `syncNow()` – Sicherheitsregeln, die erhalten bleiben müssen:
  1. Jeder Schreibvorgang nennt die Revision, auf der er beruht (`revision=eq.X`); hat jemand
     dazwischen geschrieben, wird nichts überschrieben, sondern neu geholt und zusammengeführt.
  2. Ein Gerät ohne eigene Daten (`localIsPristine()`) lädt nur herunter, nie hoch.
  3. Schrumpfen Lebensräder oder beschriebene Tagebuchseiten plötzlich deutlich gegenüber dem
     letzten Sync (`syncCounts`), wird nicht hochgeladen, sondern mit der Cloud zusammengeführt.
  4. Während Tagebuch oder ein Bearbeitungsfenster offen ist, wird nichts Fremdes eingespielt.
  5. Jedes Gerät behält seine eigene Sprache (`settings` wird nicht synchronisiert).
  6. Löschungen reisen mit: `state.geloescht` (`'z:'/'e:'/'m:'/'s:' + id` → `{t, d}`) wird
     synchronisiert, `syncMerge()` entfernt Gelöschtes (`delApply`). Ein eingespieltes Backup
     holt Gelöschtes bewusst zurück (`delReviveAll`).
- Bekannte Grenzen: es wird jeweils der ganze Stand übertragen.

## Testen
Bisher wurde mit Playwright (Chromium, headless) getestet: App als `file://` laden, ca. 4 Sekunden
Intro-Animation abwarten (danach erscheint die Anmelde-Sperre, solange keine Sitzung besteht), dann über `page.evaluate` und Klicks prüfen. Für den Sync wurde der
Supabase-Server mit `context.route(...)` nachgebaut (Konten, Revisionen, abgelaufene Tokens).
Vor jedem Push: Syntax prüfen und die betroffenen Abläufe testen. Daten des Nutzers nie riskieren.

## Seit 1.78.0
- Startseite: Inhalt scrollt unter dem Rahmen (`body::before` z-index 60 + dunkles Band `.home-veil` z 59), Rad ohne eigenen
  Hintergrund. Neuer Regler-Knopf = Bild `img/knob-gold.webp` (Faltpapier-Goldkugel, ersetzt das SVG); Wunsch-Linie im Rad in
  `KNOB_GOLD` mit diesen Knöpfen an den Ecken.
- Symbole Leiste für 6 Bereiche: `ico-wheel` (Sechseck), `ico-areas` (6 Rauten) – vorläufig selbst gezeichnet; Freude-Symbol
  = Sonne des Nutzers.
- Bilder des Nutzers: Adventskranz `advent-1…4` (rote Kerzen), Baum `stickers/tree`, Stern `trophy-star`, Krippe mit Hund
  `stickers/crib-dog`, liegender Hund `stickers/dog-lying`, Vitrine `vitrine.webp`, Freude-Trophäe `orb-sun`.
- Hundeplatz am Regal: 24.12.–6.1. steht dort die Krippe (größer, der Hund liegt darin), am Wochenende der liegende Hund, sonst
  der sitzende. Krippe ohne Hund als Trophäe (`trophy-crib`) fehlt noch.
- Vitrine ab Stufe 6 (ein Jahr): neben (breit) bzw. unter (Handy) dem Regal, Feiertags-Trophäen (Ostereier, Nikolaus, Stiefel,
  Stern, Krippe) stehen darin; Fächer in % von vitrine.webp.
- Freude-Trophäe (`joy10/20/30`, Gruppe `joy`): wächst, wenn Freude seit dem ersten Wert um 10/20/30 Punkte gestiegen ist –
  ein hoher Startwert allein zählt nicht.

- Seit 1.78.1: auf allen Seiten liegt der Rahmen über dem Inhalt (`::before` z 3) mit dunklem Band darunter (`::after` z 2),
  Inhalt z 1. Gold-Knopf: Box Breathing r 9,75, im Lebensrad 17 px. Kartenbilder des Nutzers: Advent `cards/adv01…23`
  (Adventssonntage weiter mit Kranz), Feiertage `cards/h-<Schlüssel>` (`HOLIDAY_PICS`), Freude `cards/fre1…8`.

- Seit 1.78.2: Krippe ohne Hund `trophy-crib.webp` (Trophäe `xmas2`); Freude-Trophäe in drei eigenen Bildern `orb-sun-1…3`;
  neue Freude-Kartenbilder; mit Vitrine (Stufe 6) stehen die Tagebücher früherer Jahre im obersten Vitrinenfach, sobald es
  mindestens zwei sind (Trophäen dann in den drei Fächern darunter).

- Seit 1.79.0: Leisten-Symbole `ico-wheel`/`ico-areas` sind jetzt Bilder des Nutzers (Sechseck, 6 Rauten). Seite Bereiche:
  aufklappbare Karte „Warum ein Lebensrad?“ (`whyText`, beim ersten Rad offen) und je Bereich „Mehr lesen“ (`areaMore`:
  Was dazugehört, Woran du einen hohen Wert erkennst, Ein kleiner erster Schritt).

## Zwei Designs: „A Gentleman's Study“ und „A Mystery World“ (seit 1.80.0)
- Wahl je Gerät in `localStorage` `ewolfe_design` = `biz` (A Gentleman's Study) oder `classic` (A Mystery World, das bisherige
  Gold-/Papier-Design). Ein kleines Skript im `<head>` setzt vor dem Zeichnen `html.theme-biz` und `window.EW_DESIGN`;
  im Code `BIZ`. Neues Gerät → Business, Gerät mit Daten (`ewolfe_data_v1`) → classic (Bestandsnutzer behalten ihr Design).
- Erste Maske: Sprache und Design wählen, dann „Weiter“ (`firstPickSet`/`firstPickGo`, Vorschau sofort). Einstellungen: Abschnitt
  „Design“ (`designBtns`, `setDesign` speichert und lädt die App neu).
- A Gentleman's Study: Navy/Dunkelgrün, Akzent Cognac #9a6b3f, Text Leinen #dcd4b8, Überschriften und Knöpfe Noto Serif Display
  schmal (wdth 62.5) in Großbuchstaben, keine Rahmen, schlichte Knöpfe. CSS-Block „Design Business“ am Ende des CSS (`:root.theme-biz`).
- Symbole: Linien-SVGs in `img/icons-rl/ico-*.svg` (gleiche Namen wie `img/icons/ico-*.webp`); ein MutationObserver tauscht in BIZ
  jede `img/icons/ico-…webp` gegen die SVG (`designSwapIn`), auch in später gezeichnetem Inhalt. Auf cremefarbenem Papier dunkel gefiltert.
- Rad: Ist in Leinen, Wunsch Cognac mit Cognac-Punkten (`wishKnob`), Lücke Cognac → Grün (`GAP_*`, `IST_COL`, `COMPARE_COLORS`).
- Regal: Nussholzregal `img/rl/shelf.webp` (zugeschnitten 552×1254, `SHELVES.rl` mit `aspect`, `rowCap` rechnet mit dem Seitenverhältnis),
  Vitrine `img/rl/vitrine.webp` (348×1000). Keine Tiere/Feiertagsschmuck (`decorOn()` false, Schalter ausgeblendet).
- Trophäen: gleiche Regeln, andere Bilder in `img/rl/` über `trophyRl()`/`RL_TRO`: Übungen = Medaillen (6 Bänder), Tage in Folge =
  Kristall-Obelisken 1–6, je Übung Glasglocke (lotus, cherry, lemon, stones, bowl, hearts), Lebensräder = Steuerrad, Ziele =
  Silberpokal, Tagebuchseiten = Bücher mit Füller, Treue = Taschenuhr, Freude = Sonnenuhr, +10 = Fernrohr, alle Bereiche = großer
  Pokal, Ostern = Eier (creme, kobalt, grün; Titel „Osterei“), Nikolaus = Holzfigur, Stiefel, Stern. Krippe noch die alte.
- Seit 1.80.1: Name „A Gentleman's Study“. App-Symbol = Monogramm „EW“ (Didot, Leinen auf Navy, Cognac-Linie, `img/rl/app-icon.png`,
  `img/rl/apple-touch-icon.png`, im `<head>`-Skript gesetzt). Stufen = Club-Ränge (de seit 1.80.2: Gast, Anwärter, Mitglied, Ratsmitglied, Vorstand,
  Ehrenmitglied; en: Guest, Candidate, Member, Fellow, Senior Fellow, Honorary Member; `clubRanks`, `clubUp`, `clubProgressText`) auf einem gravierten Messingschild am Regalsockel (`clubPlaqueHtml`,
  `.club-plaque`, je Rang eine Raute). Favicon und Manifest-Symbol (Data-URL) sind noch das alte.
- Seit 1.80.2: Alles, was im neuen Design noch ein altes Bild zeigt, trägt einen roten Schriftzug „Platzhalter – neues Design folgt“
  (CSS `::after` im Block „A Gentleman's Study“, Sprache über `html[lang]`, das `applyLang()` setzt): Übungskarten, Atem-/Player-Bilder,
  Dankbarkeit, Impulskarten, Tagebuch-Cover und Titelseite, Coverwahl, Buchrücken, Sticker-Menü, Trophäen ohne `rl/`-Bild (`rlMissing`).
  Wenn ein neues Bild kommt, die Klasse dort aus der Liste nehmen. Glasglocken sollen wieder drei Stufen bekommen (Prompts bestellt).
- Seit 1.80.4: Das Messingschild sitzt nur auf dem vorderen Sockelbrett (left 23,3 %, top 93,1 %, 49,8 × 3,1 % des Regalbilds,
  vom Nutzer markiert), Rang und Rauten in einer Zeile. Noch per CSS gezeichnet; ein Bild der leeren Plakette ist bestellt
  (dann als Hintergrund von `.club-plaque`). Achtung: `cqh` am Schild selbst misst das Regal, nicht das Schild.
- Seit 1.80.3: Unser Hund gehört zu jedem Design. In A Gentleman's Study sitzt er (am Wochenende liegt er) ab 15 aktiven Tagen rechts
  vor dem Nussholzregal (`bizDog`); bis `img/rl/dog.webp`/`dog-lying.webp` da sind, das alte Bild mit rotem Hinweis (`RL_DOG_READY = false`).
  Sonst keine Tiere und kein Feiertagsschmuck in diesem Design.
- Noch im alten Stil (Bilder folgen): Tagebuch-Cover und Buchrücken, Übungsbilder, Impulskarten, Sticker,
  Box-Breathing-Punkt. Neue Sonnenuhr und Stiefel sind bestellt (Prompts 6b/21b im Sammelordner).

## Bibliothek seit 1.81.0 (beide Designs gleich – Grundsatz: die Funktionen sind in beiden Designs immer gleich, nur die Bilder unterscheiden sich)
- Die Bibliothek ist eine Zeile, die sich seitlich scrollen lässt (`.lib-wrap` > `.lib-scroll` > `.lib-row`): links das Regal,
  rechts später die Vitrine (Stufe 6) und weitere Gegenstände. Pfeil „›“ am rechten Rand, solange es mehr zu sehen gibt (`libScrollHint`).
  Breiten über `--sw` (Breite des großen Regals) an `.lib-row`; Vitrine `--sw × 0,5` (Business × 0,72).
- Schmales Regal (`NARROW`, Bilder `shelf-narrow`, `shelf-clean-narrow`, `shelf-dusty-narrow`, `rl/shelf-narrow`, aus den großen Regalen
  geschnitten, Mitte herausgenommen): erscheint links angebaut, sobald die Tagebücher nicht mehr ins oberste Fach passen. Dann stehen
  alle Tagebücher darin (4–5 je Fach), das große Regal trägt nur Trophäen. `k` = Breite relativ zum großen Regal, `ov` = Überlappung.
- Neue Trophäen in beiden Designs: „Angekommen“ (`arrived`, Flugzeug: in einem Bereich erreicht der Ist-Wert den Wunsch, nachdem er
  darunter lag) und „Ein Klassiker“ (`classic12`, Oldtimer 300 SL: Lebensräder in 12 verschiedenen Monaten). Bilder fehlen noch
  (`TRO_MISSING`): Ersatzbild mit rotem Hinweis `.ph-note` „Platzhalter – neues Bild folgt“ (in beiden Designs).
- Rang-Schild: lange Namen werden kleiner gesetzt (`fit`). Alle offenen Prompts: Sammelordner „2 RL Style/A Grafiken/Offene Prompts …“.
- Seit 1.82.0 Bilder des Nutzers in A Gentleman's Study: Lederhefte als Cover (`img/rl/covers/<farbe>-p|l.webp`, `RL_COVER` ordnet die
  fünf Cover-Plätze zu: navy→navy, blue→charcoal, green→green, violet→cognac, red→burgundy; aus ChatGPT-Kacheln zugeschnitten und
  hochskaliert), Buchrücken `rl/spine-*`, Glasglocken in drei Stufen (`cloche-<x>-1…3`, Box Breathing noch eine Glocke), Bücherstapel
  1–4 (`rl/books-1…4`, Maßstab hält ein Buch gleich hoch), neue Sonnenuhr, Stiefel, Krippe, Flugzeug, Oldtimer, Hund sitzend/liegend,
  Messingplakette als Bild (`rl/plaque.webp`), Monogramm von ChatGPT als App-Symbol. A Mystery World: `trophy-plane`, `trophy-car`.
  Prompt für ein schlankeres Papier-Regal (Maße wie das Nussholzregal) in „Offene Prompts …“ Teil D.
- Seit 1.81.2: A Mystery World bekommt statt der Kugeln dieselben Gegenstände wie A Gentleman's Study im goldenen Papierstil
  (`CLASSIC_NEW`: Steuerrad, Pokal, Taschenuhr, Fernrohr, großer Pokal, wachsende Bücherstapel 1–4). Ein Bild ersetzt seine
  Kugel erst, wenn sein Dateiname in `CLASSIC_READY` steht; Bücherstapel fürs Business-Design ebenso über `RL_BOOKS`/`RL_READY`.
  Die Sonne im Orb (Freude) bleibt. Kristalle, Glasglocken, Eier, Nikolaus, Stiefel, Stern, Krippe bleiben. Prompts: „Offene Prompts …“ Teil C (Nr. 25–31).
- Seit 1.81.1 statt Cognac Bronze (mehr Kontrast): auf dunklem Grund Schrift helle Bronze #d9b679 (`--gold-text`), Linien/Akzente
  Bronze #c9a463 (`--gold`, Wunschlinie, Regler); auf cremefarbenem Papier (Ziele, Tagebuch-Bereichsköpfe) #ab8b54 (Bronze 15 % dunkler).

## Seit 1.83.0
- **Impulskarten in A Gentleman's Study:** kleine englische Gemälde (Constable/Gainsborough/Stubbs-Stil, Bilder des Nutzers) in
  `img/rl/cards/<id>.webp` (48 Impulse, `advSun1…4`, `adv01…20`), auf cremefarbenem Büttenpapier mit Bronze-Linien
  (`img/rl/card-front.webp`, Fenster für das Bild, `CARD_WIN`) und navyfarbener Rückseite mit EW-Monogramm (`img/rl/card-back.webp`).
  `RL_CARDS` listet die vorhandenen; `cardImg()`/`rlCardName()`; seit 1.83.1 alle 92 Karten vorhanden (Advent 1–24, 4 Adventssonntage,
  xmas1/xmas2 = Stall mit Stern wie adv24, 13 Feiertage); fehlende würden das alte Bild mit rotem Hinweis zeigen (`.imp-win.ph-note`). „Ins Tagebuch“ zeichnet die Karte im selben Stil (`impulseCardImage`).
- **A Mystery World: schlanke Papier-Regale** (Bilder des Nutzers, Maße wie das Nussholzregal): `shelf-slim-clean|dusty|ivy.webp`,
  Anbau-Regal aus dem sauberen geschnitten (`shelf-slim-clean-narrow`, `shelf-slim-dusty-narrow`; Efeu nur am breiten Regal),
  neue Vitrine `vitrine-slim.webp` mit fünf Glasfächern. Tiere/Schmuck neu platziert (`html:not(.theme-biz) .shelf-…`).
  Staub-Regal jetzt die ersten zwei aktiven Tage (`appActiveDays() < 3`).
- **A Gentleman's Study:** Hund deutlich größer vor dem Regal (`.shelf-dog` height 34 %).
- **Seit 1.86.4 eigene Achtsamkeits-Bilder in A Gentleman's Study** (`img/rl/medi/`: lotus, cherry, lemon, stones, hearts, bowl,
  bell, blanket; vom Navy-Grund freigestellt, Glasvase durchsichtig, Skript im Sammelordner „Freigestellt/medi“): `imgPic()` tauscht
  in BIZ über `RL_MEDI` (Karten, Lemon-Player, Stille, Dankbarkeit); eigene Übungen zeigen in BIZ die Messingglocke. Roter Hinweis
  bleibt nur auf der Atem-Animation (`.breath-stage`) und den Stickern; in A Lady's Conservatory weiter auf allem Geliehenen.
  Seit 1.86.5 auch in Box Breathing (Lotus) und 4-7-8 (Kirschzweig in der Vase, ohne Himmel-Ausschnitt): das Bild wird beim
  Einatmen sanft größer (`breathLotusSet`, Faktor 0,9–1,04 von `data-base`), kein roter Hinweis mehr in AGS.
  Seit 1.86.6 eigene Sticker in AGS (`img/rl/stickers/<key>.webp`, 17 Stück, `RL_STICKER`, `stickerPath()`; Hund = `rl/dog`);
  nur der Hundekopf hat noch das alte Bild mit rotem Hinweis (`.tb-sticker-btn.st-old`). In A Lady's Conservatory alle Sticker mit Hinweis.
  **Schneiderpuppe im Reitfrack** (`img/rl/dress-form.webp`, `.lib-dress`) steht in AGS rechts neben dem Regal (immer); die Medaillen
  Seit 1.86.8 hängen die Übungs-Medaillen als Orden auf der linken Brust des Fracks (`.dress-medals`, alle erreichten Stufen,
  `DRESS_ALL_MEDALS = true`; false = nur die höchste) und stehen nicht mehr im Regal. Fernrohr und Silberpokal stehen etwas weiter hinten
  (`TRO_LIFT`). Offen für AGS: Hundekopf-Sticker, Favicon/Manifest-Symbol.
- **A Mystery World hat seit 1.86.8 auch eine Plakette** (ganz gold, aus `btn-main.webp` umgefärbt: `img/plaque-gold.webp`) **unter** dem
  Regal (auf dem Sockel sitzt schon die Goldraute), mit Rängen des wachsenden Glanzes (`glowRanks`: Funke, Glut, Flamme, Stern, Komet, Sonne).
  `rankNames(d)` wählt die Ränge je Design.
- **Seit 1.86.9 die Papier-Gegenstände statt Kugeln in A Mystery World** (`CLASSIC_READY` voll): Steuerrad, Pokal, Taschenuhr, Fernrohr,
  großer Pokal, Bücherstapel 1–4 (`img/trophy-*.webp`, goldener Low-Poly-Stil mit Funkeln, von Navy freigestellt; Stapel mit eigener
  Skalierung je Stufe). Flugzeug und Oldtimer gab es schon. Originale: „1 Harry Potter Style/A Grafiken/Originale ChatGPT“.
- **Seit 1.87.0 Bibliothek-Knopf = das eigene Regal des Designs mit Büchern** (`img/shelf-icon.webp` A Mystery World, `img/rl/shelf-icon.webp`,
  `img/rt/shelf-icon.webp`; aus den Regalbildern mit eingesetzten Buchrücken gerechnet, Skript `shelficon.py` im Scratchpad), 40 px hoch,
  ohne Kasten (`.tb-lib-shelf`). Lady-Cover (`rt/covers/*`) neu freigestellt: grauer Schattenrand rechts/unten weggeschnitten, gerade Kanten.
- Seit 1.87.1: Wer auf dem Handy (kürzere Seite < 600 px) beim neuen Tagebuch „Querformat“ wählt, bekommt eine deutliche Rückfrage
  (`diaryLandPhoneWarn`: Seite wird sehr klein, Format gilt fürs ganze Buch; Knöpfe Hochformat / Trotzdem Querformat / Abbrechen).
- **Seit 1.87.2 sind die Regale in allen drei Designs gleich hoch** (Höhe = Fensterhöhe − Leiste − 190 px; `--sw` = Höhe × `--sa`,
  das Seitenverhältnis des Regalbilds, das `tbRenderLibrary` an `.lib-row` setzt). Oben nur 24 px Rand, unten Platz für den Hund
  (`--sw / --sa × 0,07`). Die Katze sitzt nicht mehr oben auf dem Regal von A Mystery World (bekommt später einen anderen Platz); der Hund
  steht dort näher vor dem Regal. A Lady's Conservatory: unten wieder Boden zu sehen (`padding-bottom` `--sw`×0,15, Hintergrund y
  `100% + --sw×0,265`); passt das Orchideen-Tischchen auf dem Handy nicht daneben, beginnt die Zeile beim Regal (Hund ganz sichtbar),
  das Tischchen schaut links herein (Skript in `tbRenderLibrary`, setzt `scrollLeft` und `scroll-margin-left`). Seitlich scrollen bleibt überall.
- **Seit 1.87.3:** Kontrast in A Gentleman's Study 20 % stärker (`:root.theme-biz:not(.theme-retreat)`: Leinen #ece7d8, Bronze #d3b681,
  helle Bronze #e3c99d; WCAG gegen #0c1226 × 1,2). Ist-Punkte im großen Lebensrad haben die Größe der Wunsch-Knöpfe (`ew-knob`, `data-scale` 0,8,
  weil das Knopfbild einen Rand hat); im kleinen Rad auf „Bereiche“ sind die Wunsch-Knöpfe kleiner (`wishKnob(…, 0.7)`). Englisch: die zwei
  Beispiel-Übungen (`SEED_TEXT`, `mediTitle`/`mediNotes`), „Lemon meditation“ (`exLemonTitle`), „Icon“. Bibliothek in allen Designs so breit wie das
  Gewächshaus (4,78 `--sw`), Regal anfangs mittig. **Trophäen nach Perspektive:** die Bilder sind leicht von oben aufgenommen; über Augenhöhe
  (Fächer über dem mittleren, neben den Büchern, auf dem Regal) stehen nur flache/frontale Stücke (`TRO_FRONT`); jede Trophäe ist in jedem Fach gleich
  groß (Höhe relativ zum mittleren Fach), was zu hoch ist, kommt in ein anderes Fach; erst etwas kleiner (bis 86 %), dann auch über Augenhöhe, erst
  zuletzt aufs Regal (`place()` in `tbRenderLibrary`).
- Seit 1.83.2: neue Zitronen-Glocken (Zitronenzweig: Blüten → grüne Frucht → gelbe Zitrone), schmaler (Seitenverhältnis 0,70). Übungsbilder für die Achtsamkeit (Lotus, Kirschzweig, Zitrone, Steine, Herzen, Klangschale, Glocke, Decke) liegen im Sammelordner unter „Originale ChatGPT/Achtsamkeit“, noch nicht eingebaut.

## Drittes Design „A Lady's Conservatory“ (seit 1.84.0, bis 1.86.0 „A Morning Retreat“)
- **Name seit 1.86.1: „A Lady's Conservatory“** (Wahl des Nutzers, Gegenstück zu „A Gentleman's Study“). Intern bleiben der Schlüssel
  `ewolfe_design` = `retreat`, `RETREAT`, `theme-retreat` und der Ordner `img/rt/` – so behalten alle Geräte ihre Wahl.
- `ewolfe_design` = `retreat`. Das `<head>`-Skript setzt `html.theme-biz` **und** `html.theme-retreat`; im Code `RETREAT` und
  `BIZ` (BIZ ist auch hier wahr: bis eigene Bilder kommen, nutzt es alle Bilder und Funktionen von A Gentleman's Study,
  mit rotem Platzhalter-Hinweis überall: Trophäen über `rlMissing`, Regal, Vitrine, Cover, Titelseite, Impulskarten per CSS).
- Hell: Beige #efe6d8, Karten #f8f2e8, Salbei #7f9a80 (Knöpfe, helle Schrift), Salbei dunkel #5a7760 (Unterüberschriften, Ist-Linie),
  Sand #c8b08a (Wunsch, Rahmen), Schrift #3d3a35. Überschriften Cormorant Garamond, Text Jost, runde Knöpfe. CSS-Block
  „Design A Morning Retreat“ am Ende des CSS; Rad-Farben über `RETREAT ? … : BIZ ? … : …` (IST_COL, GAP_*, KNOB_GOLD, Gitter).
- Linien-Symbole sind die von A Gentleman's Study, per `filter:brightness(0.38)` dunkel.
- Design-Auswahl: drei Knöpfe untereinander (`DESIGNS`, `DESIGN_SUB`); Wechsel lädt neu, wenn sich `window.EW_DESIGN` ändert.
- Seit 1.84.1: Regal, Anbau-Regal und Vitrine sind die Bilder von A Gentleman's Study, hell umgefärbt (Eiche, `img/rt/shelf`, `rt/shelf-narrow`,
  `rt/vitrine`; gleiche Maße und Fächer, `SHELVES.rl.img`/`NARROW.rl.img` wählen per `RETREAT`). Umfärben: Helligkeit je Pixel mit
  Gamma 0,9 auf einen Holz-Verlauf gelegt (Skript im Scratchpad `lighten.py`; seit 1.84.2 Variante „gekalkt“, passend zum Tischchen).
- Seit 1.84.2: ab Stufe 3 (wo A Mystery World den Efeu bekommt) steht links vor dem Regal ein Pflanzentisch mit weißer Orchidee
  (`img/rt/orchid-stand.webp`, `.shelf-orchid` in `.shelf-unit`, `.lib-row.has-orchid` macht links Platz, `scroll-margin-left` damit
  das Einrasten ihn nicht verdeckt).
- Prompts und Entscheidungen: Sammelordner „3 Morning Retreat Style“.
- **Seit 1.86.2 eigene Möbel und das Gewächshaus:** Regal `img/rt/shelf.webp` (cremefarben, Rückwand Salbei, Efeu links; 681×1379,
  Fächer `x:[16.7, 90.6]`, Reihen gemessen), Anbau-Regal `rt/shelf-narrow` (aus der rechten Hälfte gespiegelt, ohne Efeu, `k` 400/681,
  `ov` 0,12, weil links 9 % Efeu-Rand sind), Vitrine `rt/vitrine` (Messing und Glas mit Farnen, 518×1304, Glas per Farbe-zu-Alpha
  gegen das Grau durchsichtig; Fächer `VX [13, 87]`, vier Reihen über den Farnen; Breite `--sw`×0,76), Messingschild auf dem
  cremefarbenen Sockel. Hintergrund der Bibliothek `rt/conservatory.webp` („Gewächshaus 4“): `.lib-row` ist so breit wie das Bild
  (4,78 `--sw`), Wand hinter den Möbeln, Bodenlinie an ihren Füßen, rechts scrollt man zu den offenen Türen in den Wald.
  Freistell-Skript und Bilder: Sammelordner „Fertige Bilder/Gewächshaus (1.86.2)“. Trophäen sind noch die von A Gentleman's Study.
- **Seit 1.86.3:** Steht das Anbau-Regal da, wandert der Efeu dorthin: `rt/shelf-narrow` = linker Teil des Efeu-Regals (bis x 300)
  plus ein Stück rechts davon ohne eigenen rechten Pfosten (Füßchen dort entfernt); das große Regal wird `SHELVES.rtPlain`
  (`rt/shelf-plain`, aus seiner rechten Hälfte gespiegelt, ohne Efeu, 630×1379, `x:[10, 89.8]`). Beide teilen sich eine
  Zwischenwand (den linken Pfosten des großen), `ov` 41/630. Umschalten in `tbRenderLibrary` (`if(RETREAT && NAR) SH = SHELVES.rtPlain`).
  Seit 1.86.6 Vitrine 4 mit Glasdach und cremefarbener Rückwand (`rt/vitrine`, 386×1200, Glasböden 24,4/36,9/49,5/61,9 %,
  `VX [11, 89]`, Breite `--sw`×0,68) und links das **sechseckige eingelegte Tischchen mit Orchidee** (`rt/hex-table`, ab Stufe 3,
  ersetzt das alte Orchideen-Tischchen).
- Seit 1.86.7 stehen die Möbel weiter vorn auf dem Boden (`.lib-row` padding-bottom `--sw`×0,035). Alle fehlenden Bilder für
  A Lady's Conservatory (Hund nach dem AGS-Hund als Vorlage, Trophäen, Tagebuch-Cover, Achtsamkeit, Sticker, Impulskarten):
  „3 Morning Retreat Style/Alle offenen Prompts – A Lady's Conservatory.md“. „Regal 3 (schlicht, Sockel)“ liegt bereit, noch nicht eingebaut.
- **Seit 1.86.8 eigene Trophäen, Cover und Plakette in A Lady's Conservatory** (`img/rt/`, `RT_TRO`, `RT_BOOKS`, in `trophyRl` zuerst):
  Übungen = 6 Emaille-Broschen, Tage in Folge = 6 Rosenquarze, Glasglocken je Übung in 3 Stufen (auch Box Breathing), Lebensräder =
  Armillarsphäre, Ziele = Porzellanpokal, Treue = Anhängeruhr, Freude = Sonnenuhr mit Jasmin, +10 = Gießkanne, alle besser = Blumenschale,
  Angekommen = Ballon, Klassiker = Damenrad, Bücherstapel 1–4. Fehlend (Nikolaus, Stiefel, Stern, Krippe, Ostereier) = Bilder von
  A Gentleman's Study mit Hinweis (`rlMissing` prüft `rt/`). Cover/Buchrücken aus Leinen (`rt/covers/<farbe>-p|l`, `rt/spine-*`, `RL_COVER`
  zeigt in LC auf sage, ivory, forest, blush, celadon; forest/celadon von ChatGPT im falschen Format, auf 860×1204 bzw. 1000×750 gebracht).
  Eigene goldene Plakette `rt/plaque.webp` und **Damen-Ränge** (`ladyRanks`: Gast, Gärtnerin, Botanikerin, Kuratorin, Patronin, Ehrenpatronin;
  `ladyUp`). Freistell-Skript: Sammelordner „Fertige Bilder/Trophäen und Cover (1.86.8)“.
- **Seit 1.86.0 neue Richtung „Gewächshaus am Wald“** (Nutzer: edel, vintage, verziert und schlicht, Pflanzen, ladylike in Grün
  zwischen Wellness und Waldbaden, mehr Weiß/Creme, Bibliothek in einem Gewächshaus, das sich in den Wald öffnet; Lieblingsstück
  sechseckiges eingelegtes Beistelltischchen). Farben Variante A „Gewächshaus am Morgen“: Grund Creme #f7f3ea (nach unten leicht
  grünlich bis #e8eedf), Karten #fffdf8, Schrift #262622, gedämpft #625e55, Waldgrün #2f4f3e (Knöpfe, Ist-Linie, aktive Leiste),
  Grün #3f6150 (Unterüberschriften), Salbei #8ea88a, Messing #b08d57 (Wunsch, Rahmen), Messing-Schrift #86683a. Lücke im Rad
  Salbei → helles Messing-Creme. Kontraste alle über der 30-%-Regel von 1.84.3. Bilder (Gewächshaus-Hintergrund, Regal, Wardscher
  Kasten als Vitrine, sechseckiges Tischchen, Pouf, Rattan, Terrarium, Teppich): Prompts „Bild-Prompts Morning Retreat – Gewächshaus.md“,
  Inspiration „Inspiration Gewächshaus“, Farbvergleich „Farbvergleich Gewächshaus.html“. Name seit 1.86.1 „A Lady's Conservatory“.
- Seit 1.84.3 Kontrast mindestens 30 % stärker (Wunsch des Nutzers; WCAG-Kontrast gegen Beige #efe6d8 je Farbe × 1,3, Farbton bleibt,
  nur dunkler): Schrift #292723, gedämpft #666058, Salbei #69856a, Salbei dunkel #4b6350, Sand #b69664, Sand dunkel #826a45,
  Knopf #a58552, Vergleich #a7734f, Platzhalter #90877a; feine Linien rgba(41,39,35,…) mit höherer Deckkraft (0,13 → 0,25,
  0,18 → 0,29 usw.); Linien-Symbole `brightness(0.26)` statt 0,38. Hintergründe unverändert. Neue Bilder aus den Prompts
  werden erst eingebaut, wenn sie da sind.

## Seit 1.88.0: neue Farben für A Lady's Conservatory, Vitrinen so hoch wie Regale, schmales Regal immer
- **Neue Bilder in `img/rt2/`** (die alten in `img/rt/` bleiben für Armillarsphäre, Glasglocken, Plakette, Cover-Reste). Originale und Freisteller:
  Sammelordner „3 Morning Retreat Style/Originale ChatGPT/Neue Farben (21.10.2026)“ und „Fertige Bilder/Neue Farben (21.10.2026)“.
- **Farben „bunter“** (`:root.theme-biz.theme-retreat`): Knöpfe/Ist-Linie Waldgrün #1B4D2A, Überschriften Burgund #7A0B25 (`--rt-burgundy`,
  Regel `html.theme-retreat.theme-retreat :is(.modal-title, …)`), Unterüberschriften #B81F57 (`--rt-sage-d`), Wunsch/Regler/aktive Leiste
  Himbeere #D62C68 (`--gold`, `KNOB_GOLD`, Knopf `img/rt2/knob.webp`), Seladon #79B8A7 (`--rt-celadon`, Lücke im Rad), Grund Creme mit Rosé-Hauch.
- **Bibliothek:** Himbeer-Regal `rt2/shelf` (454×1212, `x:[12, 86.5]`), schmales Regal `rt2/shelf-narrow` (Mitte herausgenommen, `ov` 0,1 = eine
  gemeinsame Wand), Vitrine `rt2/vitrine` (435×1192, fünf Fächer `VX [21, 79]`), Hintergrund `rt2/conservatory` (grüne Wand, roter Teppich; nur
  540 px breit, deshalb unscharf – neues Bild bestellt). Hintergrund in Regalhöhen gemessen (`--lh` = `--sw / --sa`). Regal und Vitrine dicht
  beieinander (`gap` `--lh`×0,012). Rosen-Tischchen `rt2/rose-table` steht vorn vor der linken Regalkante (`.shelf-orchid`, z-index 4).
  Bibliothek-Symbol `rt2/shelf-icon`. Hund gemalt `rt2/dog`, `rt2/dog-lying` (Sticker-Kopf `rt2/dog-head` liegt bereit).
- **Trophäen stehen richtig** (nur LC): Reihen enden auf der Mitte des Bodens (`rows` …23,6 / 40,9 / 56,8 / 73,4 / 90,2), kein Versatz mehr
  (`transform:none`). Über Augenhöhe (Fächer 1 und 2) liegt die Vorderkante des Bodens als Bild darüber (`.shelf-fronts`, `rt2/shelf-fronts`,
  `rt2/shelf-narrow-fronts`) und verdeckt ein Stück vom Fuß. Vitrine: Füße genau auf dem Glas (`VR0` …21,9 / 35,5 / 49,1 / 62,5 / 76).
- **Trophäen-Zuordnung LC:** Freude = Fahrrad, Ein Klassiker = Auto, Erste Dankbarkeit = Rosenkarte, Angekommen = Segelboot, +10 = Kerzenleuchter,
  Ziele = roter Pokal, Treue = Uhr, alle besser = Blumenschale, Nikolaus/Stiefel/Stern/Ostereier neu (`RT_TRO`, `RT_EGGS`, `trophyRl`).
  Broschen und Uhr klein (kommen später auf die Büste). Glasglocken passen nicht mehr: roter Hinweis (`rlMissing` erkennt nur `rt2/` und die
  Armillarsphäre als fertig). Krippe fehlt (Prompt K2 mit heiliger Familie).
- **Achtsamkeit LC:** eigene Bilder `rt2/medi/*` (`RT_MEDI` in `imgPic`, Atem-Animation, Glocke für eigene Übungen), kein roter Hinweis mehr.
- **Impulskarten LC:** 48 gemalte Szenen `rt2/cards/<id>` (`RT_CARDS`), Vorderseite `rt2/card-front` (Bildfenster oben durchsichtig),
  Rückseite `rt2/card-back`; Bild quer oben im Fenster (`CARD_WIN` mit `cover:true`, auch beim Übertragen ins Tagebuch), Text darunter.
  Advent und Feiertage fehlen noch (zeigen das alte Bild mit rotem Hinweis).
- **Cover LC:** `rt2/covers/<forest|celadon|sage|raspberry|burgundy>-p|l`, Rücken `rt2/spine-*` (`COVER_DIR` = `rt2`, `RL_COVER`). Nur kleine
  Kacheln geliefert, deshalb weich.
- **Alle Designs:** Jede Vitrine ist genau so hoch wie das Regal (Breite = `--sw / --sa` × Seitenverhältnis der Vitrine). Das schmale Regal für
  die Tagebücher steht immer da (`NAR = true`), das große trägt nur Trophäen.

## Seit 1.89.0: ein Regal pro Design (Bücher- und Trophäenteil), gleiche Vitrinen, Lady-Kleid
- **Neue Regale in allen drei Designs** (Bilder des Nutzers, gerade von vorn, Augenhöhe = mittleres Fach): je ein Möbel mit schmalem Bücherteil
  links und Trophäenteil rechts, an der Mittelwand geschnitten (`NARROW` = Bücherteil, `SHELVES` = Trophäenteil, `ov` 0, `k` = Breitenverhältnis).
  Dateien: A Mystery World `img/mw2/shelf(-ivy)(-narrow)`, A Gentleman's Study `img/rl2/shelf(-plant)(-narrow)` (ab Stufe 3 mit Monstera:
  `rlPlant`), A Lady's Conservatory `img/rt2/shelf(-narrow)`. Überhängende Pflanzen als eigenes Bild links am Bücherteil (`NARROW.*.plant`,
  `.shelf-plant`). Gemeinsame Fächer `SHELF_ROWS2`; die Reihen enden auf der Mitte der Böden. Über Augenhöhe liegt die Bodenkante vor den
  Trophäen (`*-fronts.webp`, `.shelf-fronts`, Bild über `SH.fronts`/`NS.fronts`). Das Bücherteil steht immer da (`NAR = true`).
  Ein Regal mit Spinnweben für A Mystery World fehlt noch (`dusty` zeigt vorerst das saubere).
- **Vitrinen** in allen Designs aus derselben Vorlage, gerade von vorn: `mw2/vitrine`, `rl2/vitrine`, `rt2/vitrine`; Fächer überall
  `VX [17.2, 83.9]`, `VR0` = fünf Glasböden; Höhe = Regalhöhe (Breite = `--sw / --sa` × Seitenverhältnis).
- **Plakette** in allen Designs auf dem Sockel des Trophäenteils (`.club-plaque` 19 % / 94,2 %).
- **A Lady's Conservatory:** scharfer Hintergrund `rt2/conservatory` (1536×1024); grünes besticktes Kleid mit Schuhen (`rt2/dress-shoes`,
  Schuhe im Maßstab Puppe ≈ 160 cm, Schuh ≈ 25 cm) statt der Schneiderpuppe; die Broschen (Übungen) sitzen als kleine Gruppe am Ausschnitt,
  die Uhr (Treue) an der Taille (`.dress-watch`), beide nicht mehr im Regal. Neue Glasglocken Zitrone, Kirsche, Klangschale (`rt2/cloche-*`);
  Lotus, Steine, Herzen fehlen noch. Ostereier auf Goldständern (`RT_EGGS`: Himbeere, Burgund, Rot nur mit Goldband; Grün folgt).
  Advent- und Feiertagskarten `rt2/cards/<adv01…24|advSun1…4|xmas1|xmas2|newyear|epiphany|palm|maundy|goodfri|holysat|easter|eastermon|martin>`
  (`RT_CARDS` = alle Dateien im Ordner); es fehlen ascension, pentecost, pentecostmon, harvest. Rosen-Tischchen ab Stufe 3 (wie der Efeu).
- **1.89.1:** Räume auch für A Gentleman's Study (`rl2/room`, Navy-Bibliothek mit Parkfenster) und A Mystery World (`mw2/room`, Zaubersalon mit
  Sternenfenster), gleiche Größe/Lage wie das Gewächshaus. Lady: Krippe mit heiliger Familie (`rt2/crib`), neue Armillarsphäre (`rt2/armillary`),
  fünf Eier auf Goldständern (kleiner: 0,42–0,46), Schuhe kleiner und tiefer vor dem Kleid.

## Seit 1.90.0
- A Mystery World: Regal mit Spinnweben (`mw2/shelf-dusty`, `-narrow`, `-fronts`) für die ersten zwei aktiven Tage.
- A Lady's Conservatory: Weihnachtsbaum im himbeerfarbenen Topf (`rt2/tree`) steht vom 24.12. bis 6.1. an der Stelle des Rosen-Tischchens
  (`xmasTree`, `.shelf-xmas`); sechste Cover-Farbe Rot (`TB_COVERS` hat in LC zusätzlich `crimson`, `RL_COVER.crimson = 'red'`);
  alle Glasglocken, Cover, Buchrücken, Advent- und Feiertagskarten in den neuen Farben. Kleid steht tiefer auf dem Teppich
  (`.lib-dress-wrap` margin-bottom `--dh`×−0,13).

## Seit 1.91.0
- A Lady's Conservatory: alle 19 Sticker eigene Bilder (`rt2/stickers/<key>`, Hund `rt2/dog`, Hundekopf `rt2/dog-head`; `stickerPath`), kein roter Hinweis mehr.
  Rose = pinke Rose mit Band, Musik = Stimmgabel mit Band (Wunsch des Nutzers).
- A Mystery World: Versuch, die Trophäen vom Navy-Rand zu befreien (1.91.0), gefiel dem Nutzer gar nicht und wurde in 1.91.1 komplett
  zurückgenommen (alte Bilder, nachtblaue Karte im Tagebuch bleibt). Nicht noch einmal per Skript versuchen; nur mit neuen Bildern vor Grau.

## Seit 1.92.1
- **Lebensfreude** statt „Freude“ (de; en „Joy in life“): Bereichsname, Sonne, Karte, Vergleich, Trophäentext. Die Frage (`joyFeelQ`)
  macht klar, dass es um das Leben geht, nicht um einen Tag („denk an die letzten Wochen“). Stimmung des Moments = Achtsamkeit.
- **Buchrücken:** Titel und Jahr stehen in einer senkrechten Zeile (`.shelf-key` steckt in `.shelf-title`), die Schrift wird
  kleiner, wenn die Zeile nicht passt (`--spine-fit` aus der Zeichenzahl, Hoch-/Querformat). Nichts wird mehr abgeschnitten.
- 1.92.2: Broschen am Lady-Kleid mittig unter der Spitze des Ausschnitts (`html.theme-retreat .dress-medals` left 41,5 %, top 17,8 %),
  nicht mehr auf der Brust. Prompt für sechs neue, kostbarere Broschen: „3 Morning Retreat Style/Broschen – Prompts (24.10.2026).md“.
- 1.92.3: keine Tagebücher mehr in der Vitrine (alle im Bücherteil, `oldKeys = []`); Mystery: Fuchs vor dem Bücherteil (`left:-74%`),
  nie vor dem Hund; Lady: Rosentischchen/Weihnachtsbaum links neben dem Regal (`translateX(-98%)`, Zeile `padding-left` 0,46 `--lh`,
  Raum `background-position-x` mitgeschoben); AGS: Medaillen 20 % kleiner, linker Rand bleibt, untere Reihe halb unter der oberen
  (`nth-child(n+4)` margin-top), obere linke per `clip-path` am Revers abgeschnitten; AGS-Trophäen im Tagebuch auf Navy-Karte mit
  Bronzerand (`tbIsRlTrophyImg`, `.is-trophy-rl`), weil die Freisteller Navy-Ränder haben.
- 1.92.4: Lady-Regal, Bücherteil und Vitrine (`rt2/shelf`, `rt2/shelf-narrow`, `rt2/vitrine`) hatten halb durchsichtige Rückwände
  (Rest vom Freistellen) – durch die Löcher schien die grüne Wand als helle Bögen. Löcher geschlossen (Alpha 255 im Inneren), Regal-Rückwände
  zusätzlich glatt nachgerechnet. Andere Designs geprüft: dort nur Randpixel. Neue Bilder nach dem Freistellen immer vor einer
  farbigen Fläche prüfen.
- **1.93.0 Lady-Kleider und Broschen:** bis Stufe 6 das weite Kleid (`rt2/dress-shoes`), ab einem Jahr das schmale Smaragd-Kleid
  (`rt2/dress-emerald`), jedes Jahr 24.12.–1.1. das Seladon-Kleid mit Goldstickerei (`rt2/dress-celadon`, `isXmasDressTime`); Klasse
  `dress-<art>` an `.lib-dress-wrap` setzt die Lage der Brosche (`--bx`/`--by`, waagerecht mittig im Ausschnitt). Nur **eine** Brosche
  (`.dress-brooch`): die in der Trophäen-Ansicht gewählte (`broochPickHtml`, `broochWear`, je Gerät `state.settings.brooch`), sonst die
  kostbarste erreichte (`broochWorn`). Neue Broschen `rt2/brooch-n1…6` (neue Namen gegen alte Zwischenspeicher; die alten `brooch-1…6`
  bleiben für Tagebuchseiten liegen). Medaillen in A Gentleman's Study unverändert alle am Frack.
- 1.93.1: Die Treue-Uhr (60/150/250 aktive Tage) hängt nicht mehr am Lady-Kleid, sie steht im Regal; eine kleine Kaminuhr ist bestellt
  (Prompt in „3 Morning Retreat Style/Alle offenen Prompts – A Lady's Conservatory.md“), dann `RT_TRO.loyal` umstellen.
- 1.93.2: Treue in A Lady's Conservatory = himbeerrote Kaminuhr mit Rosen und Gold (`rt2/clock`, `RT_TRO.loyal`), wächst je Stufe etwas (0,62/0,70/0,78). Original: „3 Morning Retreat Style/Originale ChatGPT/Kaminuhr (24.10.2026)“.
- **1.94.0 Regal mit angebauter Vitrine (ab Stufe 6, alle Designs):** ein Möbel (Bilder des Nutzers „… – Regal mit Vitrine (neu)“), an den
  Mittelwänden in drei Bilder geschnitten: `mw2|rl2|rt2/sv-narrow`, `sv-shelf`, `sv-vitrine` (+ `sv-narrow-fronts`/`sv-shelf-fronts`: Bodenkanten über
  Augenhöhe und die Pflanzen Efeu/Monstera, die vor dem Bücherteil hängen). Daten in `SHELF_SV` (Fächer, `VX`/`VR` der Vitrine, Plakette `plaque`
  [top, Höhe] → CSS `--plt`/`--plh`). Die Vitrine steckt dann in `.shelf-unit` (`.vit-joined`, ohne Lücke, gleiche Höhe). Hund und Mystery-Krippe stehen
  vor der Vitrine, nicht vor der Plakette. Skripte (Freistellen vom Grau, Schneiden, Messen): Sammelordner „Bibliothek nach 1, 2, 3 Jahren (24.10.2026)“.
  Neue Weihnachtsbäume (`mw2/tree`, `rl2/tree`, `rt2/tree`; schmiedeeiserner Ständer, alter Glasschmuck) links neben dem Regal (`.shelf-xmas-side`),
  jetzt auch in A Gentleman's Study. Adventskränze bleiben die alten. Mystery und Gentleman: Regal hinten an der Wand und weiter links (`.lib-row.has-left`,
  Raum nach unten verschoben). Lady: neuer Hintergrund „Gewächshaus mit Laterne“ (`rt2/conservatory`), Kleid weiter links, Hund 30 % größer,
  Bücherstapel und Auto getauscht (Tausch nach dem Einräumen in `tbRenderLibrary`), Ziele-Pokal halb so groß.
- 1.94.1: Weihnachtsbäume 40 % größer, davor die Krippe (Mystery: `stickers/crib-dog`; Gentleman/Lady: die Krippen-Trophäe `xmas2` wandert
  in der Weihnachtszeit aus der Vitrine vor den Baum, `cribFront`, `.shelf-crib-side`), Zeile hat dann links mehr Platz (`.has-xmas`).
  Mystery-Fuchs rechts neben der Vitrine (wo sonst die Puppe steht). Hund in allen Designs so groß wie in A Gentleman's Study (34 % / 12,5 %).
  Herren-Schneiderpuppe so hoch wie das Lady-Kleid (`--dh` = Regalhöhe × 0,96).
- 1.94.2: Bäume und Krippen in allen Designs an derselben Stelle und gleich groß (Baum 89,6 % Regalhöhe, Krippe 20,4 %, rechts vor dem Baum);
  Lady-Rosentischchen weiter hinten (bottom −4 %); nach dem Tausch Bücher/Auto wird das eingetauschte Stück kleiner, wenn die Reihe sonst überläuft.
- 1.95.1 Lady-Regal: obere zwei Reihen enden tiefer im Boden, die ganze Bodenkante liegt davor (`rt2/sv-*-fronts`, Perspektive); Bücherstapel ×0,65,
  Kerzenständer ×1,2, Fahrrad ×0,8, Bouquet ×1,2, Glasglocken ×0,85, Rosenquarz-Obelisk ×0,8 (`trophyRl`). Fach mit dem Bücherstapel: Boot links, Bouquet
  mittig, Bücher ganz rechts (`row.spread` → `.tro-spread`); passt es nicht, gibt erst das Bouquet (bis 75 %), dann die Bücher (bis 60 %) nach.
- Prompts Weihnachtsbaum (schmiedeeiserner Ständer, alter Glasschmuck) und Adventskranz für alle drei Designs:
  Sammelordner „Weihnachtsbaum und Adventskranz – Prompts (24.10.2026).md“.
- **1.95.0 Ende-zu-Ende-Verschlüsselung (gebaut):** Abschnitt „End-to-end encryption“ vor `syncPayload`. Ein zufälliger Datenschlüssel (AES-256-GCM)
  je Konto verschlüsselt alles, was in `user_data.data` geht (Umschlag `{ e2e:1, v, z (gzip), kv, kdf, pw, rc, code, iv, ct }`). Der Schlüssel liegt im Konto
  zweimal verschlossen: mit dem Passwort (PBKDF2-SHA256, 600 000 Runden, `pw`/`kdf`) und mit dem Wiederherstellungs-Code (24 Zeichen, `rc`); der Code selbst
  liegt mit dem Datenschlüssel verschlüsselt im Umschlag (`code`), damit jedes entsperrte Gerät ihn in den Einstellungen wieder zeigen kann. Jedes Gerät hält
  den Schlüssel lokal (`ewolfe_e2e_v1`). `kv` = Version der Schlösser: neues Passwort → neue `kv`, andere Geräte übernehmen neuere Schlösser beim Lesen
  (`e2eOpen`); `syncRemember` merkt sich `kv`, eine Abweichung erzwingt einen Schreibvorgang. Ohne Schlüssel kein Sync: Sperre „Daten entsperren“
  (Passwort, oder Code + Passwort, oder „Neu beginnen“ mit Warnung: `e2eStartOver`). Alte unverschlüsselte Zeilen werden beim ersten Sync verschlüsselt.
  Passwort vergessen: neues Passwort → auf einem Gerät mit Schlüssel neu verschlossen (`e2eRewrapPw`), sonst Code nötig (`e2ePendingPw`).
  Passwort-Regeln (`pwChecks`/`pwOk`, Häkchen `#pw-rules`): 10 Zeichen, groß, klein, Zahl, Sonderzeichen – bei „Konto erstellen“ und neuem Passwort.
  Einstellungen → „Datenschutz“: Hinweis, „Wiederherstellungs-Code anzeigen“, Datenschutzerklärung (`PRIVACY` de/en, Fenster `#privacy-modal`, ENTWURF
  mit Platzhaltern [Betreiber, Anschrift, E-Mail, AVV mit Supabase]). Getestet mit nachgebautem Supabase (Skript `e2etest.py` im Sammelordner).
- **1.96.0 Passkey (Face ID / Touch ID) statt Code:** Abschnitt „Passkey“ vor der Datenschutzerklärung. WebAuthn mit PRF-Erweiterung: der Passkey liefert ein
  Geheimnis, das den Datenschlüssel ein drittes Mal verschließt (`pk` im Umschlag: je Passkey `{ id, salt, iv, ct }`, gehört zu `kv`). `pkCreate` (rpId =
  Hostname, `user.id` = Supabase-Nutzer-ID), `pkGetOutput` (`evalByCredential`), `e2ePkUnlock` im Entsperr-Fenster (auch nach „Passwort vergessen“, dann
  wird mit dem neuen Passwort neu verschlossen). Angebot einmal nach Anmeldung/Entsperren (`pkOffer`, „Später“ je Gerät: `ewolfe_pk_later`), in den
  Einstellungen einrichten/weitere/entfernen. Braucht z. B. iOS 18 / macOS 15; sonst Hinweis `pkNoPrf`. Die Anmeldung am Konto bleibt E-Mail + Passwort.
  Getestet mit virtuellem Authenticator (Chrome, `hasPrf`): Skript `pktest.py` im Sammelordner „Datenschutz (24.10.2026)“.
- 1.96.1 Neue Texte des Nutzers auf der Seite Bereiche (de/en, Block „new texts of the user for the Bereiche page“): Karte „Das Lebensrad – Erkenne, wo du
  stehst …“ (`whyTitle`/`whyShort`/`whyText`, erster Eintrag ohne Überschrift, Absätze mit `\n\n`), „Dein nächster Schritt“ (`whyNext`) nur vor dem ersten Rad;
  Texte, Fragen und „Mehr erfahren“ für Gesundheit, Beziehungen, Finanzen, Spiritualität, Lebensfreude (Berufung seit 1.96.2 ebenfalls neu);
  Empfehlung „alle drei Monate ein neues Lebensrad“ in „Deine Entwicklung bewusst verfolgen“ und in `areasIntroNew`.
- 1.97.0 Erinnerung alle drei Monate an ein neues Lebensrad (`maybeWheelReminder`, nach `maybeAskWishes` beim Öffnen, vor der Impulskarte): ist das neueste
  Rad ≥ 91 Tage alt, Dialog „Jetzt ausfüllen“ (→ `openEvalModal`) / „Im Kalender erinnern“ (`wheelRemindCalendar`, .ics mit `RRULE:FREQ=MONTHLY;INTERVAL=3`,
  19 Uhr) / „Später“ (wieder nach 7 Tagen, `ewolfe_wheel_snooze`). Solange fällig, auch unter „Mitteilungen“ (`appNotes`, Punkt am Konto-Symbol).
  Wartet bis zu 10 s auf den ersten Sync, damit ein Rad von einem anderen Gerät zählt. `uiDialog` kennt jetzt `cancelText`.
- 1.97.1 Startseite: großer Knopf „Ziele bearbeiten“ (`#home-goals-wrap`, Text `goalsEdit`) unter dem Rad, über „Frühere Lebensräder“; öffnet die Ziele-Seite (klickt `#goals-btn`), nur sichtbar, wenn es schon ein Rad gibt.
- 1.97.2 Bibliothek in allen Designs gleich aufgebaut: eine Regel `html .lib-row` (Raum 2,667 `--lh` breit, Regal ab 0,42 `--lh`, Versatz des Raumbilds je
  Design `--rx`/`--ry`; Lady vorerst das alte Gewächshaus mit −0,17/0,045, bis der neue Raum im Aufbau des Herrenzimmers kommt). Raumbild je Jahreszeit
  (`ROOM_FILES`, `roomSeason`, `roomPicture`; neue Bilder als `room-spring|autumn|winter` eintragen). Puppe immer am selben Platz: `.lib-dress-spot`
  (0,40 `--lh` breit, zentriert); in A Mystery World steht dort ab Stufe 6 der Fuchs (`foxSpot`). Scroll-Pfeile sind echte Knöpfe (`.lib-arrow`, `libArrow`).
  Lady-Kleider: `ladyDressKind()` – Burgund (Alltag, `rt2/dress-burgundy`), Kariert 24.–30.12. und 6.1. (`rt2/dress-plaid`), Seladon-Gold 31.12./1.1.;
  Smaragd und das weite Kleid ruhen. Prompts für Räume (Jahreszeiten, neuer Lady-Raum) und Kleider: „Räume und Kleider – Prompts (25.10.2026).md“.
- **1.98.0 (25.10.2026):**
  - **Glasglocken und Obelisken** in allen Designs gleich breit wie in A Gentleman's Study, je Stufe (`trophyEvenWidth`, `CLOCHE_W`, `OBELISK_W`,
    `MW_CLOCHE_AR` = echte Seitenverhältnisse der Mystery-Glocken); die Höhe ergibt sich aus dem Bild. Lady-Rosenkarte (erste Dankbarkeit) und
    Mystery-Kristall (Tage in Folge) bleiben.
  - **Bibliothek: ganzer Raum sichtbar** (Zeile = Raumbild, `--rx` 0). Ein Aufbau für alle Designs: `--px` 0,72 (Regal überall an derselben Stelle,
    Gentleman-Regal und -Puppe dadurch 15 % weiter links im Raum), `--rs` skaliert einen Raum so, dass die Lampe gleich hoch über dem Boden hängt wie
    im Herrenzimmer, `--ry` setzt die Wandunterkante genau an die Füße des Regals (Formel im CSS-Kommentar; gemessen: Wandunterkante y 780/752/735,
    Lampe unten y 237/262/237 in den 1536×1024-Bildern). Eine alte Regel zentrierte das Regal im Fenster – jetzt überstimmt (`html .lib-row.lib-row.lib-row`).
    Gentleman-Puppe steht auf dem Teppich (`margin-bottom` −0,06 `--dh`). Weihnachten verschiebt kein Regal mehr; Baumspitze in allen Designs an
    derselben Stelle wie beim Gentleman-Baum (gemessen, `translateX` je Design).
  - **Räume je Jahreszeit** (`ROOM_FILES`): Gentleman und Lady Frühling/Herbst/Winter (`room-spring|autumn|winter`), Lady-Winter mit geschlossener
    Tür (offene Tür als Reserve `rt2/room-winter-open`). Mystery nur Sommer (Prompts: Sammelordner „Ausgang/7 Mystery – Jahreszeiten“).
  - **A Lady's Conservatory:** neuer Raum `rt2/room` (Aufbau des Herrenzimmers, Salbeiwand mit Cremeleisten); **Regal in Creme mit Rückwänden im
    Wandgrün** (Bilder des Nutzers, freigestellt und neu gemessen: `rt2/shelf`, `shelf-narrow`, `sv-*` + `-fronts`, `SHELF_ROWS_RT`, `SHELF_SV.rt`),
    Bibliothek-Symbol `rt2/shelf-icon` daraus neu. **Kein hartes Weiß mehr:** Karten/Fenster/Leiste Elfenbein #f8f1e5, Hintergrund dasselbe Elfenbein
    mit Rosé-Verlauf nach unten. **Kleider-Kalender** (`ladyDressKind`): Ostersonntag/-montag Smaragd (`rt2/dress-emerald2`), Pfingstsonntag/-montag
    salbeigrüner Mantel über besticktem Rock (`rt2/dress-pentecost`), Silvester/Neujahr Seladon-Gold korrigiert (`rt2/dress-celadon2`), 24.–30.12. und 6.1.
    Kariert, sonst Burgund. Broschen-Lage je Kleid über `--bx/--by`. Eine einzelne Vitrine gibt es nicht mehr (vor dem ersten Jahr Regal ohne, danach mit).
  - **Startseite:** Knopf „Lebensrad ins Tagebuch“ (`wheelToDiary`, wie bei den Trophäen: Bild + „Mein Lebensrad vom …“ auf die nächste freie Seite
    im neuesten Buch); im Tagebuch-Werkzeugmenü entfernt.
  - Supabase: Sicherungskopie `backup.user_data_20261024` gelöscht.
  - Bestellte Bilder (Sammelordner „Ausgang“): Gentleman Weste zweireihig und Smoking (Medaillen müssen auf die linke Brust passen), Lady Bluse
    (Celadon) und Rock (Deep Forest Green) mit halbhohen Budapestern, Mystery-Jahreszeiten.
- 1.98.1: Mystery-Räume je Jahreszeit (`mw2/room-spring|autumn|winter`, draußen immer Nacht mit Mond und Schloss). Lady-Broschen 15 % größer
  (`.dress-brooch img` 0,039 `--dh`) und an den vom Nutzer markierten Stellen: Pfingsten auf dem rechten Revers (60,5 % / 14,4 %), Ostern unten im V
  zwischen den Körbchen (50 % / 20,8 %), Silvester oben zwischen den Körbchen (51 % / 16,2 %).
- 1.98.2: **Drei Outfits für die Herren-Schneiderpuppe** (A Gentleman's Study, Bilder des Nutzers, freigestellt mit `cutgent.py` im Sammelordner
  „Ausgang“): Alltag grüner Samt-Reitrock (`rl2/dress-riding`, ersetzt `rl/dress-form`; die Mary Janes aus dem Bild entfernt), Smoking
  (`rl2/dress-tux`) vom 24.12. bis 1.1., am 6.1. und Ostersonntag/-montag, zweireihige Navy-Weste (`rl2/dress-vest`) an allen anderen Feiertagen aus
  `holidayKey` (ohne Advent). `gentDressKind()`, Klasse `gent-<art>`; die Medaillen je Outfit auf der freien linken Brust (`.gent-* .dress-medals`).
- 1.98.3: Lady-Alltag wechselt täglich zwischen Burgund-Kleid, Bluse Pink + Rock Burgund (`rt2/dress-blouse-pink`) und Bluse Weiß + Rock Navy
  (`rt2/dress-blouse-navy`), beide mit Budapester-Pumps (`ladyDressKind`, Tag seit 1970 modulo 3). Brosche auf der Bluse links auf Logo-Höhe (61 % / 17,5 %).
- 1.98.4: viertes Lady-Alltagsoutfit: Schluppenbluse mit grünem Bleistiftrock (`rt2/dress-bow-green`; im Bild des Nutzers waren die Schuhe
  vertauscht – jeder Schuh an Ort und Stelle gespiegelt, danach 20 % kleiner); Wechsel jetzt über vier Outfits (modulo 4). Brosche auf dem Knoten der
  Schleife. Prompts für sechs weitere Kleider: Sammelordner „Ausgang/8 Lady – neue Kleider“.
- **1.99.0 (28.10.2026):**
  - **Sync repariert** (externe Prüfung bestätigt): `achtsamkeit.log` reist jetzt mit (`syncPayload`, `syncNormalize`, `achUnion`; ein Stand ohne das Feld
    löscht nie lokale Einträge, `syncApplyState` vereinigt immer; wächst das Log dabei, wird im nächsten Durchgang hochgeladen). **Änderungsstempel**
    für Tagebuchseiten und Ziele (`mt`, `md` = Gerät `ewolfe_device_id`, `h` = Vorgänger-Stempel; Fingerabdrücke je Gerät in `ewolfe_fp_v1`,
    `syncStampItems` vor jedem Vergleich, `syncFpRefresh` nach Übernahme, `syncFpInit` beim Start). `syncResolve`: die neuere Fassung gewinnt,
    wenn sie aus der anderen hervorgeht (auch kürzere/gleich lange Korrekturen); unabhängige Änderungen einer Seite = Konflikt: neuere bleibt,
    ältere als eigene Seite `<id>~<hash>` mit `konflikt` dahinter (gelber Hinweis, „Behalten“/„Löschen“, `tbConflictKeep`), gleiche Id auf allen Geräten.
    Ziele: kein Überspringen mehr bei 5 aktiven (`mergeBackupInto(..., 'sync')`, auch über Bereiche hinweg, Prioritäten neu 1…n); mehr als 5 →
    Hinweis `goalsOverNote` auf der Ziele-Seite. Backup-Import bleibt „nichts Vorhandenes überschreiben“. Alte Daten ohne Stempel werden über ihren
    Inhalt erkannt (`'f' + Fingerabdruck`). Test: `synctest.py` mit nachgebautem Supabase (zwei Geräte), im Scratchpad.
  - **Ziele:** ein Formular für alles (`goalEditOpen/Save/Delete`, `#goal-edit-modal`, z-index 120): Knopf „+ Ziel hinzufügen“ oben auf der Ziele-Seite
    mit Bereichswahl, leere Tabellenzelle = neues Ziel in dem Bereich, Ziel antippen = bearbeiten (Titel, Grund, Maßnahmen, Datum, Bereich,
    erreicht/wieder aktiv, Erreicht-Datum). Im Bereichsfenster schließt nur das Häkchen ab (`.goal-check-box`), der Titel öffnet das Formular,
    ✕ fragt nach. Ziele-Seite auch vor dem ersten Rad (Hinweis + Knopf, Tabelle ohne Prozentzeile). Tabellen-Pfeile für die Maus (`gtArrowsInit`).
  - **Überall:** Konto-Symbol `#acct-float` auf jeder Seite, in allen Designs 40 px vom rechten Rand (`ACCT_RIGHT`); Fenster über dem Tagebuch
    (`html.diary-open`). Versionszeile am Ende jeder Seite (`pageFooters`, Bibliothek); Startseite unten Datenschutz · Impressum · AGB (`legalOpen`,
    Texte `IMPRINT`/`TERMS`, ENTWURF, Haftungsausschluss für körperliche/seelische Schäden im gesetzlich zulässigen Rahmen). Kein Gummiband-Ziehen,
    Hintergrund hinter der App in Design-Farbe (`overscroll-behavior`, `<head>`-Skript). Favicon/Manifest = Monogramm (`manifest.webmanifest`,
    `manifest-classic.webmanifest`, `img/rl/icon-*`, `img/icon-*`).
  - Tagebuch: „Bild hinzufügen“ im Werkzeug-Menü (neben Sticker); Lady: helle Symbole auf den grünen Knöpfen und dem Cover; auf dem Handy zeigt
    „Ansicht/Schreiben“ nur das Symbol. Lebensräder vergleichen: „Vergleich ins Tagebuch“ (`comparePictureSvg`, `compareToDiary`), Lady-Legende lesbar.
  - Trophäen **teilen** (`trophyShare`, Bild 1080×1350 im Design, Teilen-Menü oder Download).
  - Bibliothek: Puppen an der Wand neben dem Regal (Füße auf Regalhöhe), Herrenpuppe 8 % kleiner (nicht kleiner als die Dame). Brosche mit dem Finger
    verschiebbar (`broochPosStyle`, `state.settings.broochPos` je Outfit, je Gerät); Blusen: über der Brustlinie (16 %).
  - **Lady-Alltag nach Jahreszeit** (`ladyDressKind`): Sommer kurz/ohne Arm (Burgund, Blusen pink/navy, Rot ärmellos, Weiß bestickt, Teppich-Neckholder),
    Herbst/Winter langarm (Schluppenbluse mit Slingbacks `bow-slingback`, Rot mit Strickjacke, Paisley grün, Teppichrock mit Pullover, Bestickt mit
    Strickjacke, Military, Matrosen-Jeans), Frühling alle; Feiertagskleider unverändert. Freigestellt aus den Chat-Bildern (539 px breit) mit
    `fixshoes.py` (Schuhe ohne Grau, Kontaktschatten; `SMOOTHBG=1` für glatte Bodenflächen).
  - Bilder repariert: Budapester (Blusen) neu geschnitten, Lady-Buchrücken ohne Goldlinien, Lady-Trophäen ohne grauen Schatten (Bücherstapel,
    Broschen, Rosenkarte), Kartenvorderseite mit sauberen Ecken, Klangschale neu aus dem Original (Rand nicht mehr abgeschnitten).
  - Bestellt (Sammelordner „Ausgang“): 9 Lady-Bücherstapel scharf (alte nur 230 px breit), 10 Mystery-Trophäen neu (Nutzer soll sagen, welche).
- 1.99.1: Glasglocken (alle Designs, `isCloche` in `tbRenderLibrary`) belegen zuerst die untersten Fächer (Wunsch des Nutzers); die übrigen Trophäen
  füllen wie bisher von oben. Mystery-Glasglocken sind in Ordnung; neue Mystery-Trophäen nur mit Perspektive „gerade von vorn, Augenhöhe“ prompten.
- **1.99.2 Klemmbrett, Tagesseite, Trophäen-Collage (Wunsch des Nutzers):**
  - **Habit Tracker** auf einem Klemmbrett an der Wand links neben dem Regal (`.lib-clipboard`, gezeichnet `clipboardSvg()`, bis Bilder je Design
    kommen), auch im Tagebuch-Werkzeugmenü „Gewohnheiten“. Fenster `#habit-modal` (Holzbrett, Klammer, Papier): ein Wochenblatt Mo–So
    (`habitWeek`, `isoWeek`), bis 8 Gewohnheiten (`HABIT_MAX`) mit optionalem Lebensbereich, Kästchen zum Abhaken (keine Zukunft), „Ins Tagebuch“
    = Wochenblatt als Bild (`habitSheetSvg`, `habitToDiary`). Daten `state.habits = { list:[{id,name,area,pos,mt}], marks:{'YYYY-MM-DD|id':{v,t}} }`,
    synchronisiert (`habitsOf`, `habitsMerge`: Gewohnheit mit neuerem `mt`, Haken mit neuerem `t` gewinnt), Löschen = Grabstein `'h:' + id`.
    Abgehakte Tage zählen als aktive Tage.
  - **Tagesseite** (eigener Seitentyp, „Neue Seite ▾ → Tagesseite“, auch als bevorzugter Seitentyp `day`): `page.tages = { dank, fokus, area,
    schritt, gut, gelernt, mood }` – eigene Fragen (bewusst anders als das 6-Minuten-Tagebuch), Fokus mit Lebensbereich-Symbol, Stimmung als Gesicht
    (`moodFace`), Datum oben. Felder nehmen nichts mehr an, wenn sie voll sind (wie die Bereiche-Seite). `tbAreaTextLen` zählt Tagesseite und Collage mit.
  - **Trophäen-Collage:** „Ins Tagebuch“ legt die Trophäe klein auf eine Seite „Meine Trophäen“ (`page.collage`, 4 je Seite, Name + Datum, 2×2).
    Die Seite bleibt, wo sie begonnen wurde; ist sie voll, beginnt am Ende eine neue. Dieselbe Trophäe kommt nicht zweimal.
  - Bilder fürs Klemmbrett je Design sind bestellt (Prompts im Chat vom 28.10.2026).
- 1.99.3: Klemmbrett lehnt im mittleren Fach des Bücherteils (oder im nächsten freien darunter, `clipRow`). Lob für Gewohnheiten nach 30/60/90 Tagen
  am Stück (`habitStreak`, `habitPraise30/60/90`, je Gewohnheit nur ein größeres Lob als zuvor, `h.praise`), „n Tage am Stück“ unter dem Namen.
  Lady: neue scharfe Bücherstapel `rt2/books-n1…n4` (`RT_BOOKS`); Blusen-Outfits neu: `blouse-green` (Mint/Waldgrün) und `blouse-navy2`, das rosa-burgunderne
  ist raus. Mystery neu vor Grau: Flugzeug `trophy-n-plane`, Oldtimer `trophy-n-car`, Stern `trophy-star2`, Sonnenkugel `orb-sun-n` (alle drei Freude-Stufen).
  Freistell-Skripte: `cutgrey.py` (`STRICT=1` nimmt grauen Schein und eingeschlossenes Grau mit – nicht für silberne Dinge), `fixshoes.py` (`NOPOCKET=1`
  für dunkle Röcke) im Scratchpad; Originale auf dem Schreibtisch (IMG_1141/1142/1145–1151/1154).
- 1.99.4: Mystery neu vor Grau: großer Pokal mit fünf Edelsteinen (`trophy-n-cup-grand`, alle Bereiche besser) und Fernrohr (`trophy-n-telescope`, +10).
- 1.99.5: Mystery neu vor Grau: Steuerrad `trophy-n-wheel`, Ziele-Pokal `trophy-n-cup`, Taschenuhr `trophy-n-watch`, Bücherstapel `trophy-n-books-1…4`
  (`CLASSIC_NEW`). Eingeschlossene graue Schatten (Kette/Speichen) per Nachbearbeitung entfernt (Grau mit wenig Sättigung, L 50–150).
- 1.99.6: Mystery-Fabergé-Eier neu (`faberge-n-pink|blue|mint`). Klemmbrett als Bild: Mystery `mw2/clipboard`, Gentleman `rl2/clipboard`; Lady noch gezeichnet
  (Bild bestellt, dann `clipImg` ergänzen). Achtung: `cutgrey.py` mit `STRICT=1` frisst graue Häkchen auf Papier – bei Papier/Schrift ohne STRICT.
- **1.99.7 Bibliothek (Wunsch des Nutzers 29.10.2026):** Leisten-Seite „Tagebuch“ heißt jetzt „Bibliothek“ (`navDiary`). Oben statt des Titels ein Umschalter
  Tagebuch · Gewohnheiten (`.tb-switch`, `tbSwitchTool`); die Gewohnheiten sind ein Werkzeug der Bibliothek (`tbView = 'habits'`, `tbRenderHabits`; das Brett
  `.habit-board` wird aus `#habit-modal` hineingehängt und vor jedem Neuzeichnen zurückgelegt). Geschlossen lugt das andere Werkzeug hinten hervor
  (`.tb-stack` mit `z-index:0`, `.tb-peek-clip` hinter dem Cover, `.tb-peek-book` hinter dem Brett; antippen wechselt). `habitOpen()` (Klemmbrett im Regal)
  öffnet die Bibliothek mit den Gewohnheiten. Brett im Stil des jeweiligen Klemmbretts (CSS je Design). Gewohnheiten löschen per ✕ vor dem Namen.
  „Ins Tagebuch“ legt eine **Wochenseite** an (`page.habitWeek`, `habitPageHtml`), die live die Haken zeigt; dort kann man abhaken (auch im Lesemodus,
  `tbBindSlot`), Zukunft gesperrt. Mystery: Seiteninhalt endete eine Leistenhöhe zu früh (blauer Block unten) – `.page-modal > .modal` bottom 38px.
- 1.99.8: Trophäe Gewohnheiten (Gruppe `habit`, `habit30/60/90`): roter Kristall `crystal-red` wächst, wenn eine Gewohnheit 30/60/90 Tage am Stück abgehakt ist.
  Zwei kleinere rote Kristalle kommen noch (dann je Stufe eigenes Bild). In AGS/LC noch Platzhalter (kein eigenes Bild).
- 1.99.9: Mystery-Kristalle neu vor Grau: Übungen `crystal-n-mint|blue|purple|pink|silver|gold`, Tage in Folge Regenbogen `crystal-n-1…5` (Stufe 6 = 5, größer;
  Bodenspiegelung per `cutbase.py` abgeschnitten), Gewohnheiten `crystal-red-a`, `-b`, `crystal-red`. Originale: „Eingang 24.10.2026“ IMG_1171–1190.
- **2.0.0 (29.10.2026):** Zustimmung zu AGB + Datenschutz: Häkchen bei „Konto erstellen“ (Pflicht), wer sich auf einem Gerät ohne Zustimmung anmeldet,
  wird einmal gefragt (`consentCheck` nach jedem Sync, `ewolfe_consent_v1`, `CONSENT_VERSION`; Ablehnen = abmelden). Einstellungen: Datenschutz ganz unten.
  Rechtliches-Fenster `#privacy-modal` z-index 650 (über Anmeldung und Dialogen). Betreiber „eWolfe GbR“ eingetragen (Gesellschafter-Namen, Anschrift,
  E-Mail fehlen noch). Offenes Klemmbrett = Bild des Designs als `border-image` (`mw2|rl2|rt2/clipboard`, Lady = Herren-Brett mit Ornament unten in der Mitte),
  Papier liegt darüber. Hervorlugendes Werkzeug gerade, 80 % breit, oben (`.tb-peek-*`). Regenbogen-Kristall mit zwei Spitzen `crystal-n-2b` als Stufe 2,
  die anderen rücken auf, volle Druse = 100 Tage.
- **2.1.0 (30.10.2026) Geführtes oder leeres Tagebuch (Wunsch des Nutzers):** Beim neuen Buch zuerst die Frage Geführt / Leer (`tbNewBookAsk`, danach das Format).
  `diary.kind` = `guided` | `free` (fehlt = frei), `diary.guided` = `morning` | `evening` | `both`; Einstellungen des Buchs: „Art des Tagebuchs“ und darunter
  entweder Morgens/Abends/Beides oder die Seitenart (`tbSetKind`, `tbSetGuided`, `tbApplyKind`: eine leere letzte Seite wechselt mit). **Geführte Seite**
  (`page.guided = { date, mode, dank0–2, ziel0–2, satz, mom0–2, besser }`, `guidedPageHtml`, `GUIDED_KEYS`): Morgens = Dafür bin ich dankbar (3), Das macht
  heute zu einem guten Tag (3), Mein Satz für heute; Abends = Drei schöne Momente, Was ich morgen anders mache. Eigene Worte, Name bewusst nicht
  „5-Minuten-Tagebuch“ (Marke). Ersetzt die Tagesseite von 1.99.2 (alte `page.tages` werden weiter angezeigt; `defaultPageType 'day'` wird zu `guided`).
  Freie Seiten lassen sich im geführten Buch über „Neue Seite“ einfügen (Fortsetzungsseiten dort liniert, `tbTextType`). **Dankbarkeit** aus der Achtsamkeit
  füllt im geführten Buch mit Morgen-Teil die Dankbarkeits-Zeilen der heutigen Seite (`gratToDiary`), sonst wie bisher auf eine freie Seite.
  **Eigene Seiten für Eingefügtes:** Impulskarten auf eine Karten-Seite, 2 je Seite (`page.cards`, `cardsPageHtml`); Trophäen wie bisher Collage;
  Gewohnheiten-Wochenseite = Klemmbrett des Designs als Rahmen (`.tb-habitpage` mit `border-image`, `--hb`). Sync: `kind`/`guided` werden ergänzt,
  wenn sie lokal fehlen. Mystery-Trophäen (`trophy-n-*`, `crystal-n-*`, `crystal-red*`, `faberge-n-*`, `orb-sun-n`, `trophy-star2`) ohne grau-beigen Schein
  und ohne graue Bodenschatten: `dehalo.py` (Sammelordner „Skripte (29.10.2026)“) rechnet nahe am Rand das Grau (118) heraus. Test: `guided.py` dort
  (beim Test über file:// kann `impulseCardImage` kein Bild erzeugen – im Test ersetzt). Bestellt: Tagebuch-Papier mit Rahmen je Design („Ausgang/12“),
  Klemmbrett mit Wochenblatt je Design („Ausgang/13“).
  **Wöchentliche Gewohnheiten:** bis 3 (`HABIT_WEEK_MAX`) neben bis 8 täglichen, `h.freq = 'week'` (fehlt = täglich), Wahl im Formular (`habitEditFreq`).
  Ein Haken gilt für die ganze Woche (`habitWeekOn`, `habitToggleWeek`): gespeichert am Tag des Abhakens (vergangene Woche: deren Sonntag), Abhaken
  entfernt alle Haken der Woche. Eigener Abschnitt „Wöchentlich“ unter den täglichen Zeilen (`habitWeeklyRows`, Brett und Tagebuchseite), „n Wochen am
  Stück“, Lob nach 4/8/12 Wochen (`habitPraiseW*`). Trophäe (roter Kristall) zählt nur tägliche Gewohnheiten. **Wunsch des Nutzers:** Klemmbrett und
  Wochenseite sollen später ganz das Bild von ChatGPT sein (auch das Papier mit vorgedruckten Zeilen und Kästchen: 8 täglich × 7, Trennlinie, 3 wöchentlich
  mit einem breiten Kästchen); die App schreibt dann nur Tage, Namen und Häkchen darauf. Bis die Bilder da sind, liegt unser Papier im Bild-Rahmen.
  **Umgesetzt (30.10.2026):** Klemmbrett = nur noch das Bild `img/<mw2|rl2|rt2>/clipboard2.webp` (aus IMG_6123/6124/6125, freigestellt mit `cutclip.py`,
  ausgemessen mit `measure.py`, beide im Sammelordner „Skripte (29.10.2026)“): `CLIP_GEO` hält je Design in % des Bildes die 7 Spalten, 8 Zeilen, Kästchengröße,
  11 Namenslinien, 3 breite Wochen-Kästchen und die Kopflinie. `habitSheetHtml(montag, seitenIdx|null)` legt Titel, Woche, Wochentage, Namen (Caveat),
  „+ Täglich“/„+ Wöchentlich“ auf freien Linien und Häkchen (SVG) darauf – im Regal-Werkzeug klickbar, im Tagebuch als Wochenseite (`habitPageHtml`, Klassen
  `tb-habit-cell`, gleiche Bindung). Unter dem Brett nur ‹ KW › und „Ins Tagebuch“; das Formular schwebt über dem Brett, dort steht auch „n Tage/Wochen am
  Stück“ (auf der Linie ist kein Platz). Neues Klemmbrett-Bild: freistellen, messen, Werte in `CLIP_GEO` eintragen.
  **Tagebuch-Papier:** jede Seite außer dem Titelblatt liegt auf dem Papier des Designs (`img/<d>/paper-p|l.webp`, aus IMG_6113–6119), CSS-Block „every diary
  page lies on the paper“: Ränder `--pt/--pb/--ps` als ganze 28-px-Zeilen (hoch 84/112/48, quer 84/84/64 × `--tbk`), Linien/Karo/Punkte nur im Schreibbereich
  (`--pat` mit `background-clip:content-box`, Ursprung bleibt die Seite, damit Text und Linien im Takt bleiben). Bestehende Seiten haben dadurch weniger Platz
  (Wunsch des Nutzers: in der Beta egal).
- **2.2.0 (31.10.2026) Tagebuch-Korrekturen (Wünsche des Nutzers):**
  - **Eine geführte Seite pro Tag** (`tbGuidedToday`): Weiterblättern beim Schreiben legt danach eine freie Seite an (`tbTextType`, liniert);
    „Neue Seite → Geführte Seite“ springt zur heutigen, mit Hinweis `guidedOnePerDay`.
  - **Seitenmuster nur auf normalen Seiten:** Seiten mit eigenem Aufbau (`tbOwnLayout`: geführt, Karten, Trophäen-Collage, Gewohnheiten-Woche,
    alte Tagesseite) bekommen nie Linien/Karo/Punkte (Klasse `type-blank`, Menü „Seitenansicht“ ausgeblendet, `tbSetPageType` ignoriert sie).
  - **Umbruch:** `tbFitsOffline` misst ohne unteren Rand (`padding-bottom` 0, Höhe bis `--pb`). Safari zählt den unteren Innenabstand nicht in
    `scrollHeight` – mit dem breiten Papierrand (2.1.0) brach der Text erst mehrere Zeilen unter dem Rahmen um. `tbHandleOverflow` prüft jetzt
    genauso (nicht mehr am echten Feld). Hochformat: 18 Zeilen je Seite. Außerdem nahm `tbSplitForFitOffline` das letzte Wort mit, wenn der
    Schnitt genau an einem Zeilenende lag (behoben).
  - **Schlichtes Papier** je Buch (`diary.paper` = `plain` | `fancy`, Einstellungen „Papier: Verziert / Schlicht“, `tbSetPaper`, synchronisiert wie
    `kind`): Papierfarbe glatt, zwei Linien des Design-Rahmens ohne Ornamente, per CSS gezeichnet (`.tb-paper-plain` `::before`/`::after`,
    `--pp-*` je Design, Lage/Farben aus den Papierbildern gemessen). Regel mit `html:root`, sonst gewinnen die Papierregeln der Designs.
  - **A Lady's Conservatory:** die Lady-Regel für Eingabefelder (weiß, `!important`) gilt nicht mehr im Tagebuch (`:not(.tb-page *)`) – sie
    verdeckte seit 2.1.0 Papier und Linien jeder freien Seite.
  - **Gewohnheiten-Woche im Tagebuch ohne Klemmbrett** (`habitPageHtml`): Tabelle auf dem Tagebuchpapier (`.tb-habitweek`, `.tb-hw-*`): Täglich
    mit 7 Kästchen, Wöchentlich mit einem breiten Kästchen, weiter abhakbar (`tb-habit-cell`). Das Klemmbrett-Bild bleibt im Regal-Werkzeug.
  - **Woche beginnt am Sonntag** (`weekStart`; die Parameter heißen weiter `mondayKey` = erster Tag der Woche). KW-Nummer = die des Montags
    (`isoWeek(days[1])`). Alte Wochenseiten (Montag-Schlüssel) zeigen weiter Mo–So.
  - **Speicher:** Impulskarten im Tagebuch (`cardDataUrl`, 480 px breit): Safari kann kein WebP schreiben und lieferte statt dessen ein PNG von
    1,1–1,6 MB je Karte – wenige Karten füllten den ganzen Speicher („Tagebuch voll“). Jetzt WebP bzw. in Safari JPEG auf der Papierfarbe
    (`CARD_PAPER`), ca. 70–150 KB. Alte große Karten verkleinert `shrinkStoredImages` beim Start (`shrinkCardUrl`, ab 120 KB). Einstellungen →
    Backup zeigt den Speicher und was ihn belegt (`renderSettingsStorage`).
  - Test: `t220.py` (Chromium + WebKit, alle drei Designs, über `python3 -m http.server`, nicht file://) im Scratchpad.
  - **Offen:** Designs trennen (Vorschlag: jedes Buch merkt sich das Design, in dem es angelegt wurde, und behält Cover/Papier) – Entscheidung des Nutzers steht aus.
- **2.2.1 (1.11.2026) Bilder nicht kopierbar (Wunsch des Nutzers):** `img, svg, canvas` mit `-webkit-touch-callout:none` (kein „Bild sichern“ bei langem
  Druck auf iPhone/iPad), `user-drag`/`user-select:none`; `imgGuard` blockt das Kontextmenü auf Bildern, Bibliothek (`.lib-row`, `.shelf-unit`),
  Tagebuchseiten und Flächen mit Hintergrundbild sowie das Herausziehen (`dragstart`). Schreibfelder behalten ihr Menü. Bildschirmfotos und
  Entwicklerwerkzeuge lassen sich nicht verhindern. Test: `t221.py` im Scratchpad.
- **2.2.2 (1.11.2026) iPad-Hochformat, Karten, Lebensrad, Konto-Symbol (Wünsche des Nutzers):**
  - **Gewohnheiten-Werkzeug:** stand mit `margin-top:22%` (von der Breite) zu tief und wurde unten abgeschnitten. Jetzt
    `--hw:min(620px, 100cqw, 53cqh)` (Brett samt Zeile „‹ KW › / Ins Tagebuch“ ≈ 1,5–1,7 × Breite, Tagebuch dahinter 0,18 ×), Gruppe senkrecht
    mittig (`margin:auto`, `padding-top` für das hervorlugende Werkzeug, `.tb-peek` `top` = dieser Abstand). Tagebuch-Cover ebenso mittig statt unten.
    Geprüft (WebKit) auf 744×1050, 820×1110, 1024×1292, 1366×950, 390×760 in allen Designs (`hb.py`, `sizes.py` im Scratchpad).
  - **Impulskarten-Seite:** Karten höchstens 80 % der Zelle und nie höher als die Zelle (`.tb-cards-grid` eine Zeile `minmax(0,1fr)`), Datum darunter.
  - **Lebensrad ins Tagebuch:** `tbAppendBlock` misst ohne unteren Innenabstand (Safari zählt ihn nicht in `scrollHeight`); vorher rutschte
    „Mein Lebensrad vom …“ zu weit nach unten und der Umbruch schob es auf die nächste Seite. Gilt auch für Trophäen/Dankbarkeit.
  - **Konto-Symbol** (`acctFloatUpdate`): steht auf jeder Seite an derselben Stelle (Ruheplatz der Kopfleiste über `offsetTop`), auf der
    Startseite scrollt es nicht mehr mit weg. Getestet auf allen Seiten: sichtbar, obenauf, öffnet die Einstellungen (`acct.py`).
- **2.2.3 (1.11.2026) Neue Ränge in A Lady's Conservatory (Wunsch des Nutzers):** `ladyRanks` = Die Suchende, Die Träumerin, Die Entdeckerin,
  Die Visionärin, Die Weise, Die Lichtgestalt (en: The Seeker, The Dreamer, The Explorer, The Visionary, The Sage, The Luminary); die Aufstiegs-Sätze
  `ladyUp` neu dazu geschrieben. Ersetzen Gast/Gärtnerin/Botanikerin/Kuratorin/Patronin/Ehrenpatronin von 1.86.8. Passt aufs Messingschild (`fit`).
- **2.2.4 (1.11.2026) Lady-Kleider aussortiert, Schuhe in Größe (Wünsche des Nutzers):**
  - Aus dem Wechsel (`ladyDressKind`): Rot mit Strickjacke, Paisley grün, Teppichrock mit Pullover, Rot ärmellos, Teppich-Neckholder (Bilder bleiben
    im Ordner). Alltag jetzt je 4: Sommer `burgundy, blouse-green, blouse-navy2, embroidered-white`; Herbst/Winter `bow-slingback, embroidered-cardigan,
    military, sailor-jeans`. Bow-Slingback (Nr. 1) und Pfingsten (Nr. 17) will der Nutzer neu machen (neue Bilder).
  - **Schuhmaß:** Lady 1,70 m, Schuhgröße 38. Maßstab: Schulter bis Boden ≈ 140 cm ≈ 973 px → 6,95 px/cm (alle Kleiderbilder 1100 px hoch, gleicher
    Aufbau). Ein Schuh 38 in dieser Ansicht ≈ 18 cm hoch (≈ 125 px), Stiefelette ≈ 150 px, Ballerina ≈ 95 px. Verkleinert: Schleifen-Slingbacks ×0,82,
    Military-Stiefel ×0,9, grüne Budapester-Wedges ×0,81 (Schleifen bleiben ganz). Navy-Wedges (+7 %) und alle anderen (±5 %) unverändert.
    Skript `shoescale.py` (GrabCut trennt Schuh und Mahagoni-Ständer, `WOODBG=1` wenn der Schuh nicht rot ist, `LACES=1` nimmt Schnürsenkel/Schleifen
    mit, Füße darunter per `cv2.inpaint`), Kopie in `Lebensrad APP/eWolfe-Skripte/`. Übersicht nummeriert: `dresses.py` (ebenda).
- **2.2.5 (1.11.2026) Lady-Puppen bereinigt und gleich gestellt (vom Nutzer markiert):**
  - Graue Schatten aus den Fotos entfernt (unter dem Saum der grünen Bluse, Rechteck hinter dem Navy-Ständer, „Pfeil“ unter dem Knauf der
    Slingbacks, Grau zwischen den Jeansbeinen): `shadows.py` (geringe Sättigung, mittleres Grau, berührt Transparenz, nur y 600–958, nie auf
    den Schuhen). Die vier Feiertagskleider bewusst nicht (Seladon/Salbei-Stoffe sind selbst grau-grün).
  - **Vorbild grüne Bluse:** Kugelfüße des Ständers bei y ≈ 965 von 1100, Schuhe davor bis zum Bildrand. Navy (Füße 1015), Burgunder (1050),
    Weiß bestickt (1020), Matrosen-Jeans (1010) standen tiefer (größere Puppe): Figur und Ständer ×0,951/0,919/0,946/0,955 um die Mitte oben
    verkleinert, Schuhe bleiben unverändert an ihrem Platz (`align.py`/`align2.py`: Schuhe per GrabCut in engen Rahmen je Schuh, Ständerfüße/Beine/Knauf
    als feste „kein Schuh“-Flecken; `BOXONLY=1` wenn Schuh und Ständer dieselbe Farbe haben; alte Umrisse und Schattenreste werden entfernt).
    Skripte in `Lebensrad APP/eWolfe-Skripte/`. Neue Kleiderbilder künftig gleich so prüfen (Füße auf 965, Schuhe davor, keine grauen Schatten).
- **2.3.0 (1.11.2026) Schlichte Bibliothek, leise Meldungen, Konto löschen (Wünsche des Nutzers nach dem KI-Ältestenrat):**
  - **Bibliothek: Raum / Schlicht** (`state.settings.libView`, je Gerät; `libSimple`, `setLibView`, `libViewSegHtml`): Umschalter unter dem Regal und in den
    Einstellungen (Abschnitt „Bibliothek“, `renderLibViewSettings`). Schlicht = `tbRenderLibrarySimple`: nur der Bücherteil des Regals des Designs (`NARROW.clean`
    bzw. `NARROW.rl`, ohne Pflanze) mit Tagebüchern, Plus und Klemmbrett, mittig, ohne Raum, Trophäen, Puppe, Tiere, Schmuck, Plakette, Rangzeile.
    Trophäen und Stufen zählen still weiter. Sticker, Impulskarten, Achtsamkeit unverändert.
  - **Leise Meldungen:** keine großen Trophäen-Fenster mehr (`trophyCheck` setzt nur noch beim allerersten Mal alle als gesehen) und kein Rang-Fenster
    (`applyLevel` merkt die Stufe in `ewolfe_level_note`). Beides erscheint als kleine Zeile oben in der Bibliothek, nur in der Raum-Ansicht (`libNewsTake`,
    `libNewsHtml`: Rang-Satz, „Du hast eine neue Trophäe erhalten: …“ bzw. „n neue Trophäen“, „Ansehen“ öffnet die erste, ✕). Neue Trophäen leuchten
    dreimal sanft (`.is-new`). Als gesehen gilt alles, sobald die Zeile erscheint; in der schlichten Ansicht bleibt es ungesehen.
  - **Konto löschen** (Einstellungen → Konto, `accountDelete`): Rückfrage mit „Backup herunterladen“, dann Passwort (wird per Anmeldung geprüft), dann
    `POST /rest/v1/rpc/delete_own_account`. Supabase-Funktion `public.delete_own_account()` (security definer, `search_path ''`, nur `authenticated`) löscht
    `auth.users` mit `auth.uid()`; `user_data` geht per `on delete cascade` mit. Danach alle `ewolfe_*`-Schlüssel des Geräts gelöscht außer Design,
    Sprachwahl, Atem-Musik (`ACC_KEEP_KEYS`), Neustart → Anmelde-Sperre.
  - Behoben: In `I18N.de` hatte ein `//`-Kommentar (2.2.3) `glowRanks` verschluckt – Bibliothek in A Mystery World auf Deutsch stürzte ab.
  - Test: `t230.py` im Scratchpad (Chromium + WebKit, drei Designs, iPad 820 und Handy 390, nachgebautes Supabase).
- **2.3.1 (1.11.2026) Schlichtes Regal symmetrisch (Wunsch des Nutzers):** eigene Bilder `img/<mw2|rl2|rt2>/shelf-simple(-fronts).webp` = linke Hälfte von
  `shelf-narrow` plus ihr Spiegelbild (beide Ecken gleich; Skript `mirror.py`, Kopie in `Lebensrad APP/eWolfe-Skripte/`), Fächer `x:[x0, 100 − x0]`.
  **Im schlichten Regal steht nie eine Pflanze** (kein Efeu, keine Monstera, kein Tischchen) – auch nicht auf höheren Stufen.
- **2.3.2 (1.11.2026) Schlichtes Regal perspektivisch richtig (Idee des Nutzers):** `img/<mw2|rl2|rt2>/shelf-simple2(-fronts).webp` (neuer Name gegen alte
  Zwischenspeicher; `shelf-simple` von 2.3.1 entfernt, Kopie im Ordner „veraltet“). Bücherteil + Trophäenteil nebeneinander, die Mitte (Mittelwand und der
  Großteil des Trophäenfachs) herausgenommen, linker Teil an den rechten Abschluss gesetzt, Naht im Fach 48 px überblendet; Breite = Bücherteil
  (Schnitt links bei 250/250/200 px). So sieht man links die linke und rechts die rechte Innenwand. Rechte Fachgrenze `SIMPLE_XR` in
  `tbRenderLibrarySimple` (rl2 83,7 · mw2 82,5 · rt2 seit 2.3.3 82,5). Lady: grauer Freistell-Saum an den Pfosten entfernt. Skripte in `Lebensrad APP/eWolfe-Skripte/`:
  `schlicht-zusammen.py`, `schlicht-rand.py`, `schlicht-kante.py`; Test `t232.py` (Chromium + WebKit, drei Designs, 820 und 390).
  Texte: überall „Schneiderbüste“ statt „Puppe“ (Wunsch des Nutzers; en „tailor’s bust“ mit typografischem Apostroph – ein gerader würde den String brechen).
  Das cremefarbene Lady-Regal vom 25.10. stammte nicht aus der Regal-Serie (andere Perspektive, ~28 % breiter) – in 2.3.3 ersetzt.
- **2.3.3 (1.11.2026) Neues Lady-Regal, Gentleman-Papier und -Klemmbrett (Bilder des Nutzers, Eingang 01.11.2026):**
  - **Lady-Regal** in Creme mit Salbei-Rückwand in der Bauart der Serie (gleiche Perspektive: in jedem Fach nur die äußere Innenwand sichtbar):
    freigestellt mit `cutclip.py`, an der Mittelwand geschnitten (Pfosten 310–341 px im Freisteller), dann je ein Streifen aus der Fachmitte genommen
    (17 px Bücherteil, 25 px Trophäenteil), damit Bücher- und Trophäenteil **genau so breit sind wie beim Gentleman** (Wunsch des Nutzers):
    `rt2/shelf3-narrow` 325×1258 (`x:[17.8, 90.2]`), `rt2/shelf3` 496×1258 (`x:[0.8, 88.5]`), `k` 325/496; Bodenkanten der oberen zwei Böden
    `rt2/shelf3(-narrow)-fronts`; `SHELF_ROWS_RT` neu gemessen (grüne Rückwand endet am Boden, Reihe endet 0,8 % tiefer). Schlichtes Lady-Regal daraus
    neu (`rt2/shelf-simple2`, Schnitt bei 240 px, `SIMPLE_XR.rt2` 82,5). Alte `rt2/shelf*` entfernt (Kopie im Ordner „veraltet“). Das Regal mit Vitrine
    ab einem Jahr (`rt2/sv-*`) ist noch das alte cremefarbene – passendes Bild bestellt (Prompt in `eWolfe-Präsentationen/`).
  - **Gentleman-Tagebuchpapier** mit schlichteren Ecken: `rl2/paper2-p|l` (gleiche Größe und Rahmenlage wie vorher, CSS-Ränder unverändert).
  - **Gentleman-Klemmbrett** `rl2/clipboard3` (Dateiname je Design über `CLIP_FILE`/`clipName()`), `CLIP_GEO.rl2` neu gemessen (`measure.py`, kaum Abweichung).
  - Neue Dateinamen gegen alte Zwischenspeicher; alte Bilder `rl2/paper-p|l`, `rl2/clipboard2` entfernt (Kopie „veraltet“).
  - Test `t233.py` (Chromium + WebKit, 820/390: Lady Raum + schlicht, Gentleman Raum, Gewohnheiten, Tagebuchseite, Mystery schlicht), Skripte
    `lady_schneiden.py`, `streifen.py`, `messen_regal.py` in `Lebensrad APP/eWolfe-Skripte/`.
- **2.3.4 (1.11.2026) Schlichtes Fach so groß wie das Bücherfach, Lady-Pfosten schmaler (Hinweise des Nutzers):**
  - Das schlichte Regal war so breit wie der ganze Bücherteil (samt rechtem Pfosten) – das Fach innen war dadurch schmaler als im Regal mit Raum.
    Neu (`schlicht2.py`): Bücherteil bis 30 px vor die Mittelwand, dann der Trophäenteil ab 30 px + rechte Innenwand (~25 px) vor seinem rechten
    Pfosten. Das Fach ist so breit wie das Bücherfach plus die rechte Innenwand. Maße je Design in `SIMPLE` (`tbRenderLibrarySimple`):
    rl2 381×1278 `x:[13.1, 85.8]`, mw2 383×1279 `x:[14.1, 84.9]`, rt2 376×1258 `x:[13.8, 86.4]`; alle drei auf dem Bildschirm gleich breit.
  - Lady-Pfosten waren ~25 % breiter als beim Gentleman (Front 30 statt 24 px bei gleicher Höhe; dicker wirken sie zusätzlich, weil die Innenwände
    cremeweiß statt dunkel sind). Je 6–7 px aus linkem, mittlerem und rechtem Pfosten genommen, dafür die Fach-Streifen kleiner (4 bzw. 19 px), Gesamtbreite
    unverändert (`streifen2.py`). Neu: Bücherteil `x:[16, 92.3]`, Trophäenteil `x:[0.8, 89.7]`. Mystery-Pfosten passen (nicht geändert).
- **2.3.5 (1.11.2026) Rechtliche Bereinigung (nach der Durchsicht „Rechtliche Durchsicht Zitate und Bilder (01.11.2026).md“ im Sammelordner):**
  - **Impulskarten ohne geschützte Zitate:** ges2 (Jim Rohn), ber1 (Steve Jobs), bez1 (Albert Schweitzer), fre1 (Karl Barth) jetzt eigene Sätze ohne Namen;
    fre2 (Chaplin) → Sprichwort „Lachen ist die beste Medizin.“; bez2 Saint-Exupéry eigene Übersetzung (die bekannte deutsche Übersetzung kann geschützt sein).
    Regel: nur Zitate von Autoren, die vor mehr als 70 Jahren gestorben sind, und keine fremden Übersetzungen neueren Datums.
  - **„Ein Klassiker“ ohne Marke:** neue Autos des Nutzers ohne Stern/Emblem: `rl/car2` (von Navy freigestellt mit `cutnavy.py`), `trophy-n-car2`,
    `rt2/car2` (`cutclip.py`). Alte Autos mit Mercedes-Stern entfernt (Kopie „veraltet“). Gentleman/Mystery erinnern in der Form noch an den 300 SL.
  - **„Fabergé-Ei“ → „Schmuck-Ei“** (en „Ornamental egg“), nur A Mystery World; Gentleman/Lady heißen „Osterei“.
  - **Schrift-Lizenzen:** `fonts/LICENSES/OFL-<schrift>.txt` (offizielle Texte aus google/fonts).
  - Test `t235.py` (Chromium + WebKit, drei Designs). Offen: Musiklizenz der Lemon-Meditation.
- **2.3.6 (1.11.2026) Osterkörbchen, überall „Osterei“ (Wünsche des Nutzers):**
  - Die Oster-Trophäe heißt in allen Designs „Osterei <Jahr>“ / „Easter egg <Jahr>“ (Mystery hieß seit 2.3.5 „Schmuck-Ei“).
  - **Osterkörbchen** (Bilder des Nutzers, vor grauem Verlauf freigestellt mit `cutgreyg.py`, grauer Bodenschatten fällt mit weg; Kopie in
    `Lebensrad APP/eWolfe-Skripte/`): `img/rl2/easter-basket` (Nest mit Lilie, Krone, Löwe, grüne Schleife), `img/rt2/easter-basket` (Nest in Rosé,
    Salbei, Burgund), `img/mw2/easter-basket` (Low-Poly-Korb), je 600 px breit. Zur Osterzeit (`isEasterTime`: Ostersonntag ± 7 Tage) in jedem Jahr
    vor dem Bücherteil (`.shelf-eggs` left −52 % bzw. Mystery −50 % des Trophäenteils), weg vom Messingschild und vom Hund; in Gentleman/Lady immer
    (wie der Weihnachtsbaum), in Mystery mit dem Hasen nur bei `decorOn()`. Nie in der schlichten Ansicht. `stickers/eggs` steht nicht mehr am Regal,
    bleibt aber für die Impulskarten `easter`/`eastermon` (Mystery).
  - Test `t236.py` (Datum per `clock.set_fixed_time` auf 30.3.2027 bzw. 15.6.2027; Chromium + WebKit, drei Designs, Raum + schlicht).
- **2.3.7 (1.11.2026) Oster-Hase je Design (Wunsch des Nutzers):** Zur Osterzeit sitzt der Hase aus den Stickern des Designs neben dem Körbchen
  (`basket` in `tbRenderLibrary`, Klasse `.shelf-rabbit`): Lady `rt2/stickers/rabbit` links davon, Mystery `stickers/rabbit` links davon (nicht mehr
  mittig vor der Plakette), Gentleman `rl/stickers/rabbit2` rechts davon (Wahl des Nutzers, `:root.theme-biz:not(.theme-retreat) .shelf-rabbit`).
  `rabbit2` = Bronze-Hase ohne den Navy-Rest zwischen den Beinen (`navyrest.py` in `Lebensrad APP/eWolfe-Skripte/`); `stickerPath` gibt in AGS
  jetzt `rabbit2` aus. Das alte `rl/stickers/rabbit` bleibt, weil eingefügte Sticker ihren Bildpfad in der Tagebuchseite speichern.
- **2.3.8 (1.11.2026) Lady-Regal mit Vitrine und neue Oldtimer (Bilder der Nutzerin):** Das Lady-Regal mit Vitrine (ab Stufe 6) ist jetzt das
  Bild aus „Lady-Regal mit Vitrine – Prompt (01.11.2026).md“ (Creme/Salbei, Bauart wie `rt2/shelf3`): freigestellt (`cutgreyg.py`), an den
  Pfostenmitten geschnitten (`sv_schneiden.py` in `Lebensrad APP/eWolfe-Skripte/`) in `rt2/sv2-narrow|sv2-shelf|sv2-vitrine` (+ `-fronts` für die
  oberen zwei Böden), `SHELF_SV.rt` neu gemessen. Fachbreiten passen ohne Streifen zum Gentleman (Bücherteil 0,17, Trophäenteil ~0,35 Bildhöhen).
  Die alten `rt2/sv-*` sind entfernt (Kopie „veraltet/rt2“). Neue Oldtimer „Ein Klassiker“: `rt2/car3` (rotes Cabrio), `rl/car3` (Silber auf
  Holzsockel, freigestellt mit dem neuen `cutflat.py`, weil Silber ≈ Grau), `trophy-n-car3` (Gold auf Sockel). `car2` bleibt im Repo, weil
  Trophäen-Collagen ihren Bildpfad speichern. Achtung: Die Radkappen von `rl/car3` zeigen in der Mitte ein sternähnliches Zeichen (noch nicht entschieden).
  Test `t238.py` (Chromium + WebKit, drei Designs, iPad quer + Handy, Stufe 6 mit allen Trophäen): keine Skript- oder Ladefehler.
- **2.3.9 (3.11.2026) Wünsche der Nutzerin (nach dem KI-Ältestenrat zur Tab-Reihenfolge):**
  - **Start am zuletzt genutzten Tab:** Die Leiste bleibt, wie sie ist. Gibt es ein Lebensrad und mindestens ein Ziel, öffnet die App auf der Seite, die zuletzt
    offen war (`navRestore` nach dem Intro, `ewolfe_last_nav` je Gerät, gespeichert in `navSync` erst nach `navRestore`, damit der Start nicht „home“ schreibt).
  - **Logo:** das Monogramm von A Gentleman's Study in allen Designs (apple-touch-icon, Favicon, Manifest, `.logo-dog`, Intro, `ICON_FULL` – der alte
    Mystery-Base64 ist raus). `manifest-classic.webmanifest` zeigt auch aufs Monogramm (wird nicht mehr eingebunden). Home-Bildschirm-Symbol ändert sich erst
    beim erneuten Ablegen.
  - **Tagebuchseite „Erfolge der Woche“** („Neue Seite ▾“, `tbAddPage(…, true, false, true)`, `page.erfolge = { week }` + `page.bereiche`): Lebensbereiche-Seite
    mit Überschrift und KW (So–Sa), oben Häkchen der Woche, unter jedem Bereich automatisch Gewohnheiten dieses Bereichs und in der Woche erreichte Ziele
    (`winsHeadHtml`, `winsAreaHtml`, live aus den Daten), darunter eigener Text.
  - **Lebensbereiche- und Erfolge-Seite nur liniert:** die Felder zeichnen ihre Linien selbst im 24-px-Takt (`.tb-area-text` Hintergrund), Seite selbst `blank`,
    `tbOwnLayout` zählt `bereiche` mit (kein Menü „Seitenansicht“).
  - **Bereichs-Symbole auf Papier in Bronze #ab8b54** (Wahl der Nutzerin gegen Grün): Gentleman/Lady auf Tagebuchseiten, Ziele-Seite, Klemmbrett
    (`PAPER_ICO_SEL`) eigene Dateien `img/icons-rl/bronze/ico-<bereich>.svg` (`designSwapEl`). Grund: **Safari ignoriert CSS-Filter auf `<image>` in SVG** –
    die per `brightness(0.42)` abgedunkelten hellen Symbole waren auf iPhone/iPad fast unsichtbar. Mystery-Symbole (Goldbilder) bleiben, sie sind gut sichtbar.
  - Test `t239.py` in `Lebensrad APP/eWolfe-Skripte/` (über `python3 -m http.server 8765`).
- **2.5.0 (4.11.2026) Weihnachtsbaum selbst schmücken (Idee der Nutzerin):** Vom **21.12. bis 6.1.** steht in allen Designs ein kahler Baum neben dem Regal
    (`isTreeTime`; Mystery nur bei `decorOn()`; nie in der schlichten Ansicht), nur die Kerzen sind fest. Antippen öffnet „Baum schmücken“ (`xmasOpen`, Fenster
    `#xmas-modal`, liegt über der Leiste, z-index 310 mit `!important` gegen die Regel `body > *`): unten die Deko-Kiste mit 12 Teilen je Design (ziehen auf den Baum,
    oder Teil antippen und dann den Baum; vom Baum ziehen = abnehmen), höchstens 30 Teile (`XMAS_MAX`), jedes Teil beliebig oft. Nur auf den Baum selbst (Umriss aus
    dem Bild, `xmasMask`/`xmasOnTree`, nicht auf den Ständer). Gespeichert je Saison (Jahr des Dezembers, `xmasSeason`): `state.xmasTree[saison] = { o:[[art, x%, y%]],
    star, gift, flown, t }` (y = Aufhängepunkt), synchronisiert (`syncPayload`, `syncNormalize`, `xmasMerge`: neueres `t` gewinnt, ein geöffnetes Geschenk geht nie
    verloren; auch in `mergeBackupInto`/`syncApplyState`). Nach dem 6.1. ist der Baum wieder kahl (neue Saison = neuer Eintrag).
    **Geschenk:** wer den Stern noch nicht hat, findet ab 21.12. ein Geschenk unter dem Baum; vor dem 24. wackelt es nur („Öffnen darfst du es an Heiligabend“),
    am 24.–26. packt Antippen es aus (`xmasGiftTap`, `gift` = Zeit), darin der Stern; Antippen = er fliegt an die Spitze (`star`, `flown`). Ungeöffnet ist es nach dem
    26. weg. Das Öffnen zählt für die Trophäe „Stern von Bethlehem“ (`xmas`, wie bisher auch eine Übung am 24.–26.; die Krippe `xmas2` = das zweite solche Weihnachten).
    Solange der Baum steht, steht der Stern nicht im Regal; ab dem 7.1. wieder dort bzw. in der Vitrine. In späteren Jahren liegt er in der Deko-Kiste (`xmasStarInBox`),
    kein Geschenk mehr (`xmasStarBefore`). Bilder: `img/<rl2|mw2|rt2>/xmas/tree-bare|star|gift|gift-open|o01…o12.webp` (freigestellt mit `cutgreyh.py`/`cutgreyg.py`,
    Bögen in 12 Teile geteilt; Originale „Eingang 04.11.2026“, Freisteller „Ausgang/16 Weihnachtsbaum selbst schmücken – alle Designs/Freigestellt (04.11.2026)“).
    Maße: `XMAS_H` (Höhe jedes Teils im Bogen, erstes = Kugel = 7 % des Baums), `XMAS_AR` (kahler und alter Baum: der alte gibt Platz/Breite vor, damit die
    Spitze dort bleibt), `XMAS_STAR` (Stern an der Spitze). Test `t250.py` in `Lebensrad APP/eWolfe-Skripte/` (Datum per `clock`, 22.12. → 24.12. → 7.1. → 22.12. Folgejahr).
- **2.4.4 (4.11.2026) Trophäen entzerrt (Wunsch der Nutzerin: am Anfang ~5 am Tag, später kaum noch):** am ersten Tag nur noch „Erste Übung“,
    danach etwa alle 2–4 Wochen eine. Neue Stufen: Übungen 1/10/25/50/100/200, Glasglocken je Übung 5/20/50, Tage in Folge 7/14/30/60/100/200,
    Lebensräder 2/5/10, Tagebuchseiten 7/30/100/250, Dankbarkeit 7/30/100 (Ziele, Treue, Freude, Gewohnheiten unverändert). **Bestandsschutz:**
    `TROPHY_OLD` = alte Stufen; `trophyKeep()` liest einmal je Gerät die gesehenen Trophäen (`ewolfe_trophies_seen`) und merkt je Gruppe die höchste alte
    Stufe (`ewolfe_trophy_keep`); `trophyList` zeigt sie weiter (`kept:true`, Titel/Text mit der alten Zahl über `tf`/`df`, Datum über `oldAt`), bis die neue
    Stufe wirklich erreicht ist – dann wird sie leise gemeldet (`trophyGotIds` ohne `kept`). **Fehler behoben:** In der Zeile von „Tage in Folge“ hatte ein
    Kommentar seit 29.10. `need`/`needShow` verschluckt – die Trophäe war nicht erreichbar. Test `t244.py`.
- **2.4.3 (4.11.2026) Wünsche der Nutzerin:**
  - **Lady-Gewohnheiten-Trophäe = Rosenstämmchen im Porzellantopf** in vier Stufen (`rt2/rose-tree-1..4`, `RT_TRO.habit` mit drittem Wert = Größe, der Topf
    bleibt gleich groß; in `trophyRl` RT-Zweig `r[2] || x.scale`). Freigestellt mit `cutgreyh.py` (`HOLE=24 HOLEMIN=25`) und danach eingeschlossenes Grau
    zwischen den Blättern (Sättigung < 13, nur im Kronenbereich, nicht die Schleife) entfernt. Kein roter Platzhalter mehr. Mystery bleibt der rote Kristall.
  - **Erfolge der Woche teilen:** Knopf (Teilen-Symbol) rechts im Kopf der Seite (`.tb-wins-share`, `winsShare(idx)`); Bild 1080×1350 im Design
    (`winsShareBlob`: Titel, KW, Häkchen, kleines Wochen-Rad, nur Bereiche mit Inhalt = automatische Zeile + eigener Text bis 6 Zeilen, Stolz-Frage;
    Schrift wird kleiner, bis alles passt). Gemeinsame Teile mit den Trophäen: `sharePal`, `shareCanvasBase`, `shareBlob` (Teilen-Menü oder Download).
  - **Stille Meditation:** auch 7 Minuten (`TIMER_CHOICES`).
  - Tests `t241.py` (Rosen im Regal), `t243.py` (Teilen-Bild + 7 Min.) in `Lebensrad APP/eWolfe-Skripte/`.
- **2.4.2 (3.11.2026) Lady-Schneiderbüsten einheitlich (Wahl der Nutzerin):** Der Knauf samt Halsdeckel ist bei allen Lady-Büsten **kupferfarbenes Metall**
    (passend zum Mahagoni-Ständer; sieht klein wie Holz aus). Die zwei Blusen hatten Gold → umgefärbt mit `knauf_kupfer.py` (`Lebensrad APP/eWolfe-Skripte/`,
    nur oberste 6,5 %, gesättigte Gold-Pixel, Farbton auf ~11 wie military/sailor-jeans): `rt2/dress-blouse-green2`, `rt2/dress-blouse-navy3`. Neue Bilder der
    Nutzerin: Nr. 1 Schluppenbluse `rt2/dress-bow-slingback2`, Nr. 17 Pfingsten wadenlang `rt2/dress-pentecost2` (freigestellt mit `cutgreyh.py`, Knauf ebenso
    umgefärbt, Füße auf y ≈ 965 von 1100). `RT_DRESS_FILE` ordnet die Art (Broschen-Lage, `broochPos`) der neuen Datei zu; alte Dateien in „veraltet/rt2“.
    **Neue Kleider-Prompts:** „copper finial and neck cap like the stand“ ergänzen. Test `t242.py`.
- **2.4.1 (3.11.2026) Gewohnheiten-Trophäe:** vier Stufen 30/90/150/300 Tage am Stück (`HABIT_TRO_DAYS`; vorher 30/60/90 – Wunsch der Nutzerin:
    sonst hat man nach 90 Tagen fast alles). A Gentleman's Study: Bonsai `rl/bonsai-1..4` (freigestellt mit `cutgreyh.py` = `cutgreyg.py` plus
    eingeschlossene graue Lücken im Laub; `RL_TRO.habit` mit drittem Wert = Größe, damit Schale und Sockel gleich groß bleiben und nur der Baum wächst).
    A Mystery World: roter Kristall, Stufe 4 = derselbe Kristall größer (ein eigenes Bild fehlt noch). A Lady's Conservatory: bis das Rosenstämmchen
    kommt, der rote Kristall mit Platzhalter-Hinweis (`trophyRl` gibt bei `RETREAT` + `habit` das Original zurück). Lob jetzt auch bei 150 und 300
    Tagen (`habitPraise150/300`, 60 bleibt). Test `t241.py`.
- **2.4.0 (3.11.2026) Wünsche der Nutzerin:**
  - **Lady-Trophäen schwebten** (unter Augenhöhe sieht man die Bodenoberseite; die Reihen endeten an der Wand): `SHELF_ROWS_RT` Reihe 4 endet bei 72,2 %,
    Reihe 5 bei 90,9 % (vorderer Teil der Oberseite von `rt2/shelf3`), `SHELF_SV.rt` Reihe 5 bei 89 %. Gemessen: Oberseite = etwas dunkleres Creme
    (~190–200) über der hellen Vorderkante (~230–240). Die Bilder selbst haben unten keinen leeren Rand (geprüft). Gentleman/Mystery nicht angefasst.
  - **Kein Hundekopf-Sticker in A Gentleman's Study** (`TB_STICKERS` ohne `dog-head` in AGS; kein Prompt dafür).
  - **Erfolge der Woche:** unten die Frage „Worauf bin ich diese Woche am meisten stolz?“ (`page.bereiche.stolz`, Block `.tb-wins-proud`); oben rechts
    klein das Lebensrad der Woche, wenn in der Woche eins gespeichert wurde (`winsWheelSvg`, in `currentColor`).
  - **Monatsrückblick** („Neue Seite ▾“, `tbAddPage('blank', false, false, false, true)`, `page.monat = { month }` + `page.bereiche` für „Mein Fazit“;
    in der ersten Woche eines Monats der Vormonat): Häkchen, erreichte Ziele und Lebensräder des Monats, je Bereich die Texte der Erfolge-Seiten
    (Woche zählt nach ihrem Mittwoch) und erreichte Ziele (höchstens zwei Zeilen), „Am meisten stolz“, eigenes Fazit (`monthPageHtml`).
  - **Sonntags-Hinweis:** sonntags ab 16 Uhr eine leise Zeile in der Bibliothek („Zeit für deine Erfolge der Woche“, Knopf „Seite anlegen“ = `winsHintGo`),
    nur solange es für die Woche keine Erfolge-Seite gibt, einmal je Woche (`winsHintDue`, `ewolfe_wins_hint`).
  - Test `t240.py` in `Lebensrad APP/eWolfe-Skripte/` (Datum per `clock.set_fixed_time` auf Sonntag 8.11.2026, 18:30; Chromium + WebKit, drei Designs, 820/390).
- **2.6.0 (4.11.2026) Speicher in IndexedDB statt nur localStorage (Wunsch der Nutzerin: mehr Platz als 5 MB):**
    Datenbank `ewolfe`, Speicher `kv`, ein Eintrag `state` = `{ json, rev, at }` (`idbOpen`, `idbGet`, `idbPut`, Schreibschlange `idbQueue`/`idbFlush`: immer nur
    ein Schreibvorgang, dazwischen zählt nur der neueste Stand). `saveState` → `storeWrite(json)`: Zähler `storeRev` +1, Kopie in localStorage (`ewolfe_data_v1`,
    Revision in `ewolfe_data_rev`), solange `json` ≤ 3,5 MB (`LS_COPY_MAX`), dann IndexedDB. Passt es nicht mehr, wird die veraltete Kopie **erst nach**
    gelungenem IndexedDB-Schreiben gelöscht, damit die kleinen Einstellungen in localStorage Platz behalten; Merker `ewolfe_data_idb` = '1' und
    `ewolfe_data_settings` (Sprache usw. für den Start). Wird es wieder kleiner, kommt die Kopie zurück.
    **Start:** `init()` läuft erst nach `storeBoot()` (letzte Zeile: `storeBoot().catch(…).then(init)`). `loadState` liest wie bisher localStorage (synchron),
    `storeBoot` öffnet IndexedDB (4 s Zeitlimit, manche Safari antworten beim ersten Öffnen nie) und nimmt den IndexedDB-Stand, wenn localStorage nichts hat oder
    `rev` größer ist als `ewolfe_data_rev`. Erster Start mit 2.6.0: die alten Daten werden nach IndexedDB kopiert (rev 1). Vor `storeBoot` schreibt `saveState`
    nichts (`storeSavedEarly`). `normalizeState` = die alten Ergänzungen (Tagebuch, Bereiche, Meditationen) für beide Wege.
    **Sonderfälle:** ohne IndexedDB (alt/gesperrt) wie bisher nur localStorage. Daten nur in IndexedDB, das aber gerade nicht lesbar: `storeBlocked`, Warnung
    `storageLoadFail` („Seite neu laden … bis dahin wird nichts gespeichert“), es wird nichts geschrieben und nichts zum Cloud-Sync geschickt. Merker gesetzt, aber
    IndexedDB leer: Warnung `storageLost` (Backup/Cloud-Sync). Sobald nur noch IndexedDB die Daten hat: `navigator.storage.persist()` (`storePersist`).
    **Grenze:** `storeCeiling()` = 20 MB mit IndexedDB (4,3 MB ohne), bewusst klein, weil der Cloud-Sync alles auf einmal schickt. Daran hängen die Warnung
    „fast voll“ (ab 85 %, `storeWarnBySize`), der Platz für Meditations-Anhänge (früher `MEDI_SAFE_TOTAL_BYTES`) und die Speicheranzeige („{mb} MB von {max} MB“).
    Die Warnung merkt sich ihre Art (`storageWarnKind`) für den Sprachwechsel. Änderungsstempel (`syncStampItems`) schreiben über `storeWrite`.
    Test `t260.py` in `Lebensrad APP/eWolfe-Skripte/` (Chromium + WebKit: Umzug, Neuladen, 6 MB nur in IndexedDB, wieder klein, 18 MB Warnung, gesperrt, ohne IndexedDB);
    `t250.py` läuft weiter fehlerfrei.
- **2.7.0 (5.11.2026) Ränge entzerrt (Wunsch der Nutzerin: zu dicht, es gibt nur 6):** neue Rang nach 3 Monaten, ½ Jahr, 1 Jahr, 1½ Jahren,
    2 Jahren seit dem ersten aktiven Tag, jeweils zusätzlich mindestens 30/60/120/180/240 aktive Tage (`LEVEL_RULES` = [Tage seit Start, aktive Tage];
    `LEVEL_DAYS`/`LEVEL_MONTHS` gibt es nicht mehr). **Bestandsschutz:** `levelKept()` rechnet die alte Stufe (7/30/100 aktive Tage, dann ½/1 Jahr) aus den
    aktiven Tagen vor dem 6.11.2026 (`LEVEL_OLD_UNTIL`) – aus den Daten, also auf allen Geräten gleich; `appLevel` = größere von beiden. Fortschrittszeile:
    `levelNext(lv)` = fehlende aktive Tage und Wartetage; angezeigt wird, was länger dauert (`levelProgress`/`levelProgressTime`, neu `clubProgressTime`).
    Aufstiegs-Sätze (`levelUp`, `clubUp`, `ladyUp`, de/en) nennen die neuen Zeiten. Alles, was an Stufen hängt (Gold, Efeu/Monstera/Rosentisch ab 3,
    Sterne ab 5, Fuchs und Regal mit Vitrine ab 6), wandert mit den Rängen. Test `t270.py` in `Lebensrad APP/eWolfe-Skripte/` (8 Fälle, Uhr gemockt,
    drei Designs, Chromium + WebKit).
- **2.7.1 (6.11.2026) Platz für alle Trophäen ohne Vitrine:** Weil das Regal mit Vitrine erst nach 2 Jahren kommt (Wunsch der Nutzerin, wenn alles Platz hat),
    stellt `place()` in `tbRenderLibrary` Trophäen, die im Trophäenteil keinen Platz finden, in die freien Fächer des Bücherteils (`narrowFree`: ohne Tagebücher,
    nicht das Klemmbrett-Fach `clipRow`, unten zuerst; über Augenhöhe nur flache Stücke wie im Trophäenteil), erst danach aufs Dach. `pl.nrows` = Trophäen je Fach
    des Bücherteils, gezeichnet in `narrowHtml`. Test `t270b.py`: alle Trophäen samt Feiertagen dreier Jahre auf Stufe 5 – in allen Designs nichts auf dem Dach
    (vorher 2–4 Stück, oben angeschnitten).
- **2.8.0 (8.11.2026) Erfolge der Woche neu (Entwurf A2 der Nutzerin, Skizzen im Sammelordner „Erfolge der Woche – Entwurf A2 (07.11.2026)“):**
    eigene Seite `winsPageHtml` (statt der Lebensbereiche-Seite mit Kopf), gleiche Daten (`page.erfolge.week`, `page.bereiche`). Aufbau: Überschrift in der Schrift des
    Designs (`--tw-font`: Marcellus / Noto Serif Display schmal / Cormorant), KW, oben rechts kleines Wochen-Rad und Teilen-Knopf; **Tracker** `winsTrackerHtml`
    (bis 8 tägliche + 3 wöchentliche Gewohnheiten, Namen in Caveat, Kästchen mit gezeichnetem Haken wie auf dem Klemmbrett, `--tw-ink`/`--tw-tick` = `.hb2`-Farben,
    „n/7“, abhakbar über `tb-habit-cell` wie die Gewohnheiten-Woche); **Bereiche** als Randnotiz (Symbol + Name links, `.tw-label`) mit zwei Schreiblinien
    (22-px-Takt, `.tw-body .tb-area-text`), wachsen bei wenig Gewohnheiten; die automatische graue Zeile ist weg (Wunsch der Nutzerin; `winsAreaHtml`/`winsAreaAuto`
    bleiben für den Monatsrückblick); **Stolz** ohne Rahmen, mittig, zwei Zeilen. Mehr Platz als andere Seiten: `.tb-wins2` beginnt 22 px höher und reicht 40 px
    tiefer (`top`/`bottom` aus `--pt`/`--pb`). Querformat: zwei Spalten (links Tracker, direkt darunter Stolz mit drei Zeilen; rechts Bereiche).
    **Teilen-Bild** (`winsShareBlob`) im selben Aufbau: Tracker mit Kästchen/Haken, Bereiche mit Text, Stolz mittig. Test `t280.py` in `Lebensrad APP/eWolfe-Skripte/`
    (Chromium + WebKit, drei Designs, iPad, Handy, Querformat-Buch, 8+3 Gewohnheiten: nichts überlappt, Haken auf der Seite setzbar). Bilder:
    „Erfolge der Woche – eingebaut 2.8.0 (08.11.2026)“.
- **2.9.0 (8.11.2026) Notizbücher, „besonders stolz“ (Wünsche der Nutzerin):**
    - Erfolge der Woche / Monatsrückblick: „Worauf bin ich diese Woche besonders stolz?“, „Besonders stolz“ (en „especially proud“).
    - **Notizbuch** = Buch mit `diary.kind = 'notes'` in `state.tagebuch.jahre` (Schlüssel wie Tagebücher, „2026/3“). Anlegen: beim neuen Buch dritter Knopf
      „Notizbuch“ (`uiDialog` mit `mergeText`, `notesKindText`), Seiten anfangs liniert. Sieht aus wie ein Tagebuch (Cover, Rücken, Papier), Titel „Notizen“
      (`notesTitle`, eigener Titel möglich), **ohne Jahreszahl** auf Cover, Titelseite, Rücken, Einstellungen und Löschfrage. Einstellungen ohne „Art des
      Tagebuchs“, Seitenarten nur Leer/Liniert/Kariert/Gepunktet. Werkzeugmenü: Neue Seite nur die vier Papierarten, keine Sticker, kein „Bild hinzufügen“;
      Zeichnen/Radierer bleiben. `tbAddPage` macht in Notizbüchern aus allem eine normale Seite.
    - **Seitenkopf** (`noteHeadHtml`): Überschrift (`page.head`, Eingabefeld in der Schrift des Designs, max. 80 Zeichen) und auf Wunsch ein Datum (`page.date`
      = `dayKey`, „+ Datum“ setzt heute, × entfernt; `tbNoteDate`). Belegt die ersten zwei Zeilen: Text beginnt 56 px × `--tbk` tiefer (`.tb-note-text`),
      der Umbruch misst das mit (`tbMeasureNotes` in `tbFitsOffline`), also 16 statt 18 Zeilen im Hochformat. Fortsetzungsseiten haben einen leeren Kopf.
    - **Nichts landet von selbst im Notizbuch:** `tbLatestBook(year)` überspringt Notizbücher (Dankbarkeit, Impulskarten, Trophäen, Lebensrad, Gewohnheiten,
      Sonntags-Hinweis); gibt es im Jahr nur Notizbücher, liefert es die nächste freie Nummer (`tbEnsureYear` legt dort ein Tagebuch an). `tbLatestBook(year, true)`
      = irgendein Buch (nur zum Öffnen der Bibliothek und nach dem Löschen).
    - **Notizen zählen nicht** für aktive Tage (`appActiveDays`) und Trophäen (Tagebuchseiten). Regal: Notizbücher stehen zwischen den Tagebüchern (nach Schlüssel).
    - Sync: Seiten wie immer (Kopf und Datum sind Seitenfelder, die Stempel greifen); `kind` wird ergänzt, wenn es lokal fehlt.
    - Test `t290.py` in `Lebensrad APP/eWolfe-Skripte/` (Chromium + WebKit, drei Designs, 820/390); `t280.py` läuft weiter fehlerfrei.
- **2.9.1 (8.11.2026) Wünsche der Nutzerin:**
    - **Lady-Papier und -Klemmbrett schlichter** (Bilder der Nutzerin aus „Ausgang/17“, Variante A: kleine Rosenknospen statt Rosensträußen): `rt2/paper2-p|l`
      (Rahmen gemessen: höchstens 1–2 px neben dem alten, CSS-Ränder unverändert), `rt2/clipboard3` (`CLIP_FILE.rt2`, `CLIP_GEO.rt2` neu gemessen, Abweichung < 0,1 %).
      Klemmbrett: freigestellt mit `cutgreyg.py` (Verlauf), Strichstücke über dem oberen Rahmen neben den Rosen per Inpaint weg, unterer Rahmen samt Rosen 11 px
      tiefer (Rand wie beim alten Bild; `lady_klemmbrett_fix.py`), Messingbogen über der Kugel stieß an den Bildrand → oben rund abgeschnitten (`lady_klemmbrett_kugel.py`).
      Alte Bilder in „veraltet/rt2“. Vorher/Nachher: „Lebensrad APP/Lady schlichter – Vorher Nachher (08.11.2026)“.
    - **Notizbücher im Regal niedriger** als Tagebücher (`NOTES_H` = 0,84 in `tbSpineHtml` und beiden Regal-Ansichten).
    - **Erfolge der Woche am Sonntag = die Woche, die gerade endet** (`winsWeek()`: sonntags Beginn der Vorwoche, sonst diese Woche; am 8.11.2026 KW 45). Gilt für
      „Neue Seite → Erfolge der Woche“, den Hinweis und `winsHintSeen`. Gibt es die Seite der Woche im Buch schon, öffnet sie sich statt einer zweiten.
      Der Hinweis in der Bibliothek kommt jetzt den ganzen Sonntag (nicht erst ab 16 Uhr; „Es ist Sonntag – …“), weiter nur in der Raum-Ansicht.
    - Tests `t291.py` (Lady-Bilder), `t292.py` (Regal), `t293.py` (Erfolge-Woche mit gestellter Uhr) in `Lebensrad APP/eWolfe-Skripte/`; `t290.py`, `t280.py` laufen weiter.
- **2.9.2 (8.11.2026) Geteilte Erfolge = die Seite im Buch (Wunsch der Nutzerin):** `winsShareBlob(page, idx)` malt die angezeigte Seite selbst ab
    (`pageCanvas(root, 1440, skip)`: längere Seite 1440 px, also 1080×1440 hoch bzw. 1440×1080 quer). Papierbild = letzte `url()` im Hintergrund der `.tb-page`, schlichtes
    Papier: Rahmenlinien aus `::before`/`::after`; je Element Hintergrundfarbe, Ränder (Kästchen, Trennlinie), `<img>`, `<canvas>` (Zeichnung), `<svg>` (Häkchen, Wochen-Rad,
    Bereichs-Symbole: geklont mit berechneten Stilen, `<image>` per `pcDataUrl` eingebettet, sonst lädt ein SVG-Bild nichts nach), Textknoten an ihrer Stelle (Range-Rechtecke,
    Breite vom Bildschirm übernommen → schmale Schriften stimmen), Textfelder mit ihren Schreiblinien (Farbe aus dem `repeating-linear-gradient`) und umbrochenem Text.
    Teilen-Knopf, Lösch-/Größen-Griffe und Konflikt-Hinweis werden ausgelassen. Ist die Seite nicht im Bild, die alte Zeichnung (`winsShareBlobDrawn`).
    Test `t294.py` (Wochen-Rad, hoch/quer, Emojis) und `t280.py`; Vergleichsbilder: „Lebensrad APP/Erfolge teilen wie im Buch (08.11.2026)“.
- **2.9.3 (9.11.2026) Erfolge der Woche enger (Skizze der Nutzerin):** Kästchen stehen direkt neben den Namen (`.tw-daily`, Namensspalte `auto`,
    höchstens 150 px × `--tbk`), die wöchentlichen Gewohnheiten rechts daneben mit je einem kleinen Kästchen (`.tw-weekly`, Name bis zwei Zeilen); im Querformat
    darunter. Bereiche je **drei Zeilen** (18-px-Takt, Schrift 12,5 px × `--tbk`, Feld fest 54 px hoch, Bereiche gleichmäßig verteilt), Stolz eine Zeile tiefer
    und drei Zeilen. `tw-many`/`tw-wide` gibt es nicht mehr. Test `t295.py` in `Lebensrad APP/eWolfe-Skripte/`.
- **2.10.0 (13.11.2026) Coach-Teilen Stufe 1 (Wunsch der Nutzerin; Entscheidungen: Codes vergibt die Betreiberin, verschlüsselt für den Coach, Coach in derselben App):**
    **Supabase** (Migrationen `coach_sharing_stage1`, `coach_share_choices`): `app_admins` (Betreiber), `coach_codes` (Coach-Codes `C…-…` mit Plätzen 5/10/20, nur Admins lesen),
    `coaches` (Name, Plätze, öffentlicher ECDH-Schlüssel `pub`, privater Schlüssel `priv` nur mit dem Datenschlüssel des Coaches verschlüsselt), `coach_invites` (Einladungscodes
    `K…-…`, einmal gültig), `coach_links` (Coach ↔ Klient, `active`, `share_wheels|goals|habits`; ein aktiver Coach je Klient), `coach_shares` (je Verbindung ein verschlüsselter
    Ausschnitt). Alles mit RLS; Schreiben nur über Funktionen (security definer, prüfen `auth.uid()`): `admin_coach_code_create`, `coach_redeem`, `coach_rekey`, `coach_set_name`,
    `coach_invite_create` (Plätze = aktive Verbindungen + offene Einladungen), `coach_invite_delete`, `coach_connect`, `coach_my`, `coach_share_set`, `coach_link_end` (löscht den Ausschnitt).
    Konto löschen nimmt alles per `on delete cascade` mit. **App** (Abschnitt „Coach sharing, stage 1“ vor `privacyOpen`, Texte `COACH_TXT` de/en, `ct()`): Einstellungen → „Coach“
    (`renderSettingsCoach`): Klient verbindet sich mit Code, Name für den Coach (`state.settings.coachName`, sonst Teil der E-Mail), wählt Lebensräder/Ziele/Gewohnheiten, Einwilligung
    (Art. 9 DSGVO) Pflicht; Schalter danach jederzeit, „Teilen beenden“. Nie geteilt: Tagebücher, Notizbücher, Dankbarkeit, Übungen, Stimmungen, Trophäen. Ausschnitt (`coachPayload`:
    Bewertungen mit Wunsch, Ziele mit Grund/Schritten, Gewohnheiten der letzten 26 Wochen) wird mit `coachSeal` (ECDH P-256 mit neuem Schlüssel je Mal + AES-256-GCM, gzip) für den
    Coach verschlüsselt und nach jeder Änderung neu hochgeladen (`saveState` → `coachPushSoon`, nach jedem Sync `coachAfterSync`; nur wenn sich der Inhalt geändert hat, `ewolfe_coach_hash`).
    „Ich bin Coach – Coach-Code eingeben“ (`coachRedeemOpen`, braucht entsperrte Daten) → Coach-Bereich (`#coach-modal`, `coachAreaRender`): eigener Name, „n von m Plätzen“,
    Einladungscodes erstellen/kopieren/löschen, verbundene Klienten (Name entschlüsselt), „Ansehen“ (`coachClientRender`: Tabs Lebensräder = `comparePictureSvg` mit 1–3 wählbaren
    Rädern, Ziele je Bereich aktiv/erreicht, Gewohnheiten je Woche) – die Zeichenfunktionen laufen kurz auf dem Ausschnitt (`coachWith` tauscht `state`). Passt der Coach-Schlüssel
    nicht mehr (nach „Neu beginnen“): „Neuen Schlüssel erstellen“ (`coach_rekey`), Klienten teilen beim nächsten Öffnen neu. Admins: „Coach-Codes verwalten“ (`coachAdminRender`).
    Datenschutzerklärung Abschnitt 3a (de/en). Test `t2100.py` in `Lebensrad APP/eWolfe-Skripte/` (nachgebautes Supabase, drei Geräte, Chromium + WebKit, 25 Prüfungen).
- **2.11.0 (13.11.2026) Persönlichkeitsrad (Wunsch eines Coaches, „Deep Ocean“):** zusätzlich zu den Lebensrädern, Karte unten auf der Seite Bereiche
    (`personaCardHtml`), Fenster `#persona-modal`. Modell: Big Five mit je zwei Aspekten = 10 Teile (DeYoung, Quilty & Peterson 2007). Fragen: die 100 Items der
    **Big Five Aspect Scales (BFAS)** aus dem IPIP – gemeinfrei, auch kommerziell frei; deutsche Fassung selbst übersetzt (`PERSONA_RAW`: Schlüssel ±1, en, de).
    **Nicht** „Deep O.C.E.A.N.“ nachbauen (eigenes Produkt, Name/Fragebogen geschützt) – nie den Namen verwenden. Neurotizismus umgekehrt als „Emotionale Stabilität“
    (Gelassenheit = umgekehrte Volatilität, Zuversicht = umgekehrter Rückzug, `PERSONA_REV`). Fragebogen 10 Seiten à 10 Aussagen (je eine aller zehn Hälften,
    `PERSONA_ITEMS`), 5 Stufen, Hinweis bei Lücken, Entwurf je Gerät (`ewolfe_persona_draft`, unterbrechen/weitermachen). Werte 0–100 % = Mittelwert, kein
    Normvergleich (`personaScore`), Stufen < 40 / 40–60 / > 60 mit eigenem Text je Hälfte (`PERSONA_TXT`). Rad `personaWheelSvg` (10 Keile in `IST_COL`, älteres
    Ergebnis gestrichelt in `KNOB_GOLD`), Vergleich per Auswahl, Ergebnis löschen (Grabstein `'p:' + id`). Daten `state.persona = [{id, ts, ans, sc}]`, synchronisiert
    (`personaOf`, `personaMerge` Vereinigung nach id; in `syncPayload`, `syncNormalize`, `syncApplyState`, `mergeBackupInto`, `delApply`, `delReviveAll`).
    **Coach:** vierter Schalter „Persönlichkeitsrad“ (Supabase-Migration `coach_share_persona`: Spalte `coach_links.share_persona`, `coach_my` liefert sie,
    `coach_share_set` mit `p_persona default null` = unverändert, ältere App-Versionen laufen weiter); geteilt werden nur die Werte, nie die Antworten; Coach-Tab
    „Persönlichkeit“ (nur lesen). Datenschutzerklärung 3a ergänzt. Test `t2110.py` in `Lebensrad APP/eWolfe-Skripte/` (40 Prüfungen, Chromium + WebKit, Bilder in
    drei Designs); `t2100.py` läuft weiter. Offen: Texte vom Coach gegenlesen lassen, auf dem iPad ansehen.
- **2.11.1 (14.11.2026) Persönlichkeitsrad verbunden wie die Lebensräder (Wunsch der Nutzerin):** `personaWheelSvg` zeichnet statt zehn Keilen eine
    verbundene Fläche über einem zehneckigen Gitter (25/50/75/100 %, Linien und Farben wie `areasWheelSvg`, Füllung mit dem Verlauf der Lebensräder, eigene
    Verlaufs-Id je Bild `personaGid`), Punkt auf jedem Wert, die fünf Grundzüge als kräftigere Linien zwischen ihren zwei Hälften; älteres Ergebnis als
    gestrichelte Fläche in `KNOB_GOLD` mit kleinen Punkten. „So liest du das Rad“ angepasst. Test `t2110.py` (40 Prüfungen) und `t2100.py` laufen.
- **2.11.2 (14.11.2026) Namen um das Persönlichkeitsrad (Wunsch der Nutzerin, wie beim Rad des Coaches):** die fünf Grundzüge stehen gebogen auf einem Ring direkt um
    das Rad (`textPath` je Grundzug, untere Bögen andersherum gezeichnet, damit man sie lesen kann; Farbe `--gold-text` bzw. Lady `--rt-sage-d`), die zehn Hälften
    außen an ihren Ecken (lange Namen zweizeilig). Die kräftigen Linien der Grundzüge reichen durch den Ring. viewBox 480×380, R 108. Test `t2110.py`/`t2100.py` laufen.
- **2.11.3 (14.11.2026) Persönlichkeitsrad rund mit farbigem Ring (Wunsch der Nutzerin nach einem Bild vom Rad des Coaches – nur der Aufbau, eigene Texte/Farben):**
    `personaWheelSvg` (viewBox 640): innen Kreise alle 10 % mit Skala 20–100, verbundene Fläche in `IST_COL`, Wert je Ecke in einem Kreis; darum ein Ring mit zehn Feldern
    (`PERSONA_RING`, im Uhrzeigersinn ab oben links: Intellekt, Begeisterung, Durchsetzung, Zuversicht, Gelassenheit, Mitgefühl, Höflichkeit, Fleiß, Ordnungsliebe, Kreative
    Offenheit), je Grundzug eine Farbe (`personaColors` je Design; zweite Hälfte dunkler, `personaShade2`), im Feld Name und zwei Zeilen eigene Worte (`PERSONA_DESC`
    de/en); Mittelwert des Grundzugs als Plakette zwischen seinen Hälften (`personaTraitScore`), Grundzüge gebogen außen. Unten liegende Texte laufen andersherum.
    Handy (< 520 px): ohne die Worte, Name größer mittig (`.pw-solo`/`.pw-desc`); Schriftgröße so, dass der Name passt (`textLength` auf `textPath` geht in Safari nicht).
    **Lady nur Farben der Farbkarte:** Offenheit Himbeere #D62C68, Extraversion Karmesin #C90016, Stabilität Waldgrün #1B4D2A, Verträglichkeit Burgund #7A0B25,
    Gewissenhaftigkeit Seladon #79B8A7 + Salbei #87A994; auf hellen Feldern dunkle Schrift (`personaInk`). Balken und Buchstaben unten in der Farbe ihres Grundzugs
    (`personaTraitCol`). „So liest du das Rad“ angepasst. Test `t2110.py` (40) und `t2100.py` laufen.
- **2.11.4 (14.11.2026) Edlere Schrift (Wunsch der Nutzerin):** Namen der Gewohnheiten (Klemmbrett `.hb2-name`, Wochenseite `.tb-hw-name`, Erfolge `.tw-name`) und der
    eigene Text auf der Erfolge-Seite (Bereiche, Stolz – auch bei Handschrift-Einstellung) in der Überschrift-Schrift des Designs (`--hd-font`/`--hd-st`, Größe je Design
    `--hd-k`: Marcellus 1, Noto Serif Display schmal 1,12, Cormorant 1,18), Farbe fast schwarz `--hd-ink` #1f1b16 (nicht die Überschriftfarbe). „+ Täglich“ bleibt Inter.
    Teilen-Ersatzzeichnung ebenso. Bilder: `t2114.py` (Klemmbrett, drei Designs), `t295.py` läuft.
- **2.12.0 (15.11.2026) Wünsche der Nutzerin (Foto/Video in `Eingang/Eingang 15.11.2026`):**
    - **Bibliothek öffnet das zuletzt beschriebene Buch** (`tbLastWrittenBook`, statt des neuesten): je Gerät die Zeit des letzten eigenen Schreibens je Buch
      (`ewolfe_book_written`, gesetzt in `saveState` → `tbNoteWrite`, wenn sich der Inhalt des offenen Buchs ändert; Vergleich über `tbBookSig`), dazu die
      Änderungsstempel `mt` der Seiten (Schreiben auf anderen Geräten). Ohne beides wie bisher das neueste Buch. Gilt auch fürs Klemmbrett (`habitOpen`).
    - **Start direkt auf der zuletzt offenen Seite:** wenn `navRestoreTarget()` eine andere Seite liefert, keine Sperre nötig ist und die Bereiche-Einführung
      gesehen wurde (`navRestoreEarly`), wird das Rad ohne Intro gezeichnet, die Intro-Fläche ausgeblendet und die Seite sofort geöffnet. Sonst wie bisher.
    - **Kein Zoomen beim Schreiben im Tagebuch:** Viewport im Tagebuch jetzt mit `maximum-scale=1` (Safari zoomt dann nicht mehr ins Feld, Fingerzoom bleibt,
      weil iOS die Grenze für Finger ignoriert). Nur auf dem echten iPhone/iPad prüfbar – die Nutzerin testet.
    - Test `t2120.py` in `Lebensrad APP/eWolfe-Skripte/` (Chromium + WebKit, drei Designs); `t290.py`, `t280.py` laufen weiter.
- **2.12.1 (15.11.2026) Bibliothek in echten Größen, Plakette, Tagebuchseite breiter, Enter (Wünsche der Nutzerin):**
    - **Maßstab:** Regal ≈ 2,12 m (der sitzende Herrenhund, 34 % der Regalhöhe = Kopf ≈ 72 cm, war richtig). Lady = 1,72 m (seit 2.20.2: 1,77 m), Schuhgröße 38: Bild 158 cm
      (Schulter–Boden 140 cm) = `--dh` 0,745 × Regalhöhe (`--lhh`); Gentleman = 1,90 m: Schulter 1,55 m, Bild 179 cm = 0,845. Vorher waren die Lady-Büsten
      ≈ 2 m groß. **Nichts schwebt:** der hintere Fuß des Ständers (`--bf`, je Bild gemessen in `DRESS_BF`/`dressBf`, Herren 0,933) steht 1 % der Regalhöhe
      unter der Sockellinie (`margin-bottom` aus `--bf`). Broschen/Medaillen wachsen über `--dh` mit.
    - **Hunde** nach dem Kopf gemessen (Augenabstand; Wunsch: Kopf wichtiger als Pfoten): Herren 34 %/12,5 % passten; Lady liegend 12,5 → 20 %; Mystery
      sitzend 37 %, liegend 14 % (vorher 34/12,5).
    - **Plakette auf dem Sockel des Bücherteils** (auch in der schlichten Ansicht und mit Vitrine): `clubPlaqueHtml(style)`, `plaqueStyle(img, rechts, [top,h])`;
      Sockelbeginn je Bild `PLQ_X0`, senkrechte Mitte des Sockelbretts `PLQ_MID` (sonst 97,2 %), 10 % kleiner, waagerecht mittig. Mystery: unter dem Bücherteil.
    - **Tagebuchseite breiter:** schmaler Rand (`tbSizeVars`: 14 px je Seite, Mystery 24 px innerhalb des Rahmens; vorher 42 px). Der Umbruch bleibt (18 Zeilen),
      weil alles mit `--tbk` wächst.
    - **Enter** in einzeiligen Feldern einer Tagebuchseite (geführte Seite, Überschrift im Notizbuch) springt ins nächste Feld (`enterkeyhint="next"`).
    - Bilder: Vorher/Nachher im Scratchpad; `t270b.py` läuft (nichts aufs Dach).
- **2.13.0 (15.11.2026) Bereiche auf der Lebensrad-Seite, neue Seite „Persönlichkeit“, mehr Zeilen (Wünsche der Nutzerin):**
    - **Leiste:** Persönlichkeit · Lebensrad · Ziele · Bibliothek · Achtsamkeit (`NAV_ORDER`; man geht der Reihe nach durch). Die Seite Bereiche gibt es nicht mehr;
      `ewolfe_last_nav` = 'areas' wird zu 'persona'. Kein Knopf „Ziele bearbeiten“ mehr auf der Startseite.
    - **Lebensrad-Seite:** `renderAreasPage()` zeichnet die Bereiche in `#home-areas` (unter „Frühere Lebensräder“, Titel „Neues Lebensrad“, Bereiche zugeklappt bis man
      einen antippt: `areasTouched`). Beim allerersten Rad (`html.first-wheel`) ist nur dieser Block zu sehen („Dein erstes Lebensrad“, Gesundheit offen).
      `openEvalModal()` scrollt dorthin; `maybeShowAreasIntro()` öffnet nichts mehr. Nach dem Speichern nach oben zum neuen Rad.
    - **Seite Persönlichkeit** (`#persona-page`, `renderPersonaPage`, `personaPageView`, `personaPageDel`): ohne Ergebnis Text + „Test starten“; mit Ergebnis oben das Rad mit
      Datum/Vergleich und den Grundzügen (`personaResultHtml` nur lesen), unten „Neuer Test“ (Weitermachen / Test wiederholen) und „Ergebnis löschen“. Der Test läuft
      weiter im Fenster `#persona-modal`; beim Schließen wird die Seite neu gezeichnet. Texte `pt().navLabel/pageTitle/newTitle`. Nie „Deep Ocean“ nennen.
    - **Symbole:** Persönlichkeit = Kopf im Profil mit Stern (`img/icons-rl/ico-persona.svg`, für AMW vorerst golden `img/icons/ico-persona.svg`); AMW Achtsamkeit vorerst
      goldener Lotus `img/icons/ico-lotus.svg` (in `navInit`) statt der meditierenden Figur. Prompts für die AMW-Bilder: `Ausgang/Ausgang 15.11.2026/Symbole A Mystery World …md`.
      `designSwapEl` tauscht jetzt auch `img/icons/ico-*.svg`.
    - **Mehr Zeilen:** freie Seiten oben eine, unten zwei Zeilen mehr (`--pt`/`--pb` 56 statt 84/112 hoch; quer 56/56): hoch 21 statt 18 Zeilen, quer 15 statt 13.
      Seiten mit eigenem Aufbau (`tb-own`) behalten die alten Ränder. **2.13.1 (Markierung der Nutzerin):** im Notizbuch stehen Überschrift und Datum in der ersten
      Zeile unter dem Rahmen, der Text folgt ohne Leerzeile (`.tb-note-text` `--pt` + 52 px statt + 80): 20 Zeilen. (`tbMeasureFor`/`tb-note-headed` sind noch da, ändern
      aber nichts mehr.) **2.13.2:** keine Schreiblinien hinter Überschrift/Datum (Notizbuchseiten tragen `tb-notes`, Papier-`padding-top` + 58 px, das Linienmuster
      ist auf die Content-Box geschnitten). **Handy quer** (kürzere Seite < 600 px, breiter als hoch): die Tagebuchseite ist so breit wie der Bildschirm, man scrollt
      (`phoneSide` in `tbSizeVars`).
    - Tests: `t2110.py` an die neue Seite angepasst, `t290.py` (Zeilengrenze 19), `t2120.py`, `t280.py` laufen.
- **2.13.3 (15.11.2026):** In A Mystery World und A Gentleman's Study standen Trophäen und Klemmbrett der unteren drei Fächer auf der Vorderkante des Bodens
    („fallen fast heraus“). `SHELF_ROWS2` enden jetzt auf der Mitte der Bodenoberseite (54,8 / 71,6 / 89,6 statt 55,8 / 72,6 / 89,9; gemessen in `mw2/shelf`, `rl2/shelf`).
    Lady (`SHELF_ROWS_RT`) stimmte schon. Noch nicht geprüft: das Regal mit Vitrine ab Stufe 6 (`SHELF_SV`).
- **2.14.0 (15.11.2026) A Gentleman's Study: eine Schrift – GFS Didot (Wahl der Nutzerin nach zwei Schriftproben im `Ausgang/Ausgang 15.11.2026`):**
    Die schmale Noto Serif Display war zu dünn. Jetzt GFS Didot (wie das Monogramm) für Überschriften (weiter in Großbuchstaben) **und** alle Texte: `--biz-display`,
    `--hd-font`, `--tw-font`, Notizbuch-Kopf, Klemmbrett-Titel, Design-Knopf, Teilen-Bilder (`sharePal` head/body), Impulskarten-Bild (nur AGS; LC behält Noto dort).
    Eine Regel `html.theme-biz:not(.theme-retreat) body *:not(.tb-page *)…` setzt Didot überall außer im Schreibtext der Tagebuchseiten (Druck-/Handschrift bleibt
    die im Buch gewählte); Beschriftungen der geführten Seite usw. ebenfalls Didot. Didot läuft kleiner: in AGS `--fs-text` 16, `--fs-sub` 18, Leiste 12 px.
    Schrift lokal: `fonts/GFSDidot-latin.woff2` (nur Latein, Umlaute dabei), Lizenz `fonts/LICENSES/OFL-GFSDidot.txt`. Nebenbei in allen Designs: Links „AGB“/
    „Datenschutzerklärung“ in der Zustimmungszeile stehen im Satz (`.consent-link`), der Kasten „Tage in Folge“ bricht um statt den Text zu quetschen.
- **2.14.1 (15.11.2026):** Oben auf der Lebensrad-Seite kein Monogramm und kein „eWolfe“ mehr (alle Designs, `.topbar .logo` unsichtbar, Element bleibt für den Code); das Konto-Symbol bleibt rechts. Antippen des Logos spielt damit auch keine Animation mehr.
- **2.14.2 (15.11.2026):** A Mystery World: Leisten-Symbole aus den Bildern der Nutzerin (Prompts vom 15.11.): Persönlichkeit = goldener Low-Poly-Kopf mit Stern `img/icons/ico-persona.webp`, Achtsamkeit = Lotus über Wasser `img/icons/ico-lotus.webp` (ersetzt die meditierende Figur `ico-medi.webp` in der Leiste; der Lotus ohne Wasser bleibt das Symbol von Spiritualität `ico-sinn`). Freigestellt vom Grau mit `cutgold.py` (Sättigung → Alpha, Löcher in der Form gefüllt; in `eWolfe-Skripte/`). Die goldenen SVG-Zwischenlösungen sind entfernt; AGS/LC nutzen weiter `img/icons-rl/ico-persona.svg` bzw. `ico-medi.svg`.
- **2.15.0 (15.11.2026) Eigener Zoom in Tagebuch, Notizbuch und Tracker (Wunsch der Nutzerin: vergrößern, scrollen, wieder verkleinern):**
    Der Browser zoomt nie mehr (Viewport immer `maximum-scale=1, user-scalable=no`, `gesturestart` überall blockiert; `zoom-ok` wird nicht mehr gesetzt) – damit springt
    beim Schreiben nichts. Stattdessen `tbZoom` (1–3): zwei Finger auf `#tb-body` (Touch-Handler mit `capture`, Mittelpunkt bleibt unter den Fingern), am Rechner
    Strg + Mausrad/Trackpad. Seite: CSS `zoom` auf `.tb-page-wrap` (Umbruch und Linien bleiben gleich); Tracker: `--hw` von `.tb-stack-habits` wird breiter (das Brett ist in
    `cqw` gebaut, CSS-Zoom würde dort den Text doppelt vergrößern). `.tb-zoomed` erlaubt Scrollen in alle Richtungen; Knopf „100 %“ oben (`#tb-zoom-reset`) stellt zurück.
    Wechsel der Ansicht und Schließen des Tagebuchs setzen auf 100 %. Wischen ist im Zoom gesperrt. Test `t2150.py` in `eWolfe-Skripte` (Fingergeste per CDP in Chromium, WebKit
    über `tbZoomSet`, Schreiben im Zoom, Zurück-Knopf, Tracker). Auf dem echten iPhone/iPad noch nicht geprüft.
- **2.15.1 (15.11.2026):** iPhone quer (`@media (orientation:landscape) and (max-height:600px)`): der Gewohnheiten-Tracker ist so breit wie möglich (höchstens 620 px, nicht mehr nach der Höhe begrenzt) und man scrollt nach unten (`.tb-body-habits`, Wrapper ohne feste Höhe, `.hb-v2 .hb2` volle Breite). Hochkant und iPad unverändert.
- **2.16.0 (15.11.2026) Karten und Sticker teilen (Wunsch der Nutzerin):** Impulskarte: Teilen-Knopf links neben „Ins Tagebuch“ (`.imp-share-btn`, `impulseShare`:
    `impulseCardImage(c, true)` liefert die Karte in voller Größe, PNG über `shareBlob`). Sticker: angetippter Sticker auf einer Tagebuchseite hat oben links einen grünen
    Teilen-Knopf (`.tb-img-share`, nur bei `img.sticker`; `stickerShare`: 1080×1080 auf dem Hintergrund des Designs, `shareCanvasBase`). Texte `shareBtn`, `shareSaved` (de/en).
    Ohne Teilen-Menü (Rechner) wird das Bild heruntergeladen. Test `t2160.py` in `eWolfe-Skripte` (drei Designs, Chromium + WebKit).
- **2.16.1 (15.11.2026, Video der Nutzerin `Eingang 15.11.2026/IMG_1269.mov`):** Auf dem iPhone quer und im Zoom ließ sich nicht nach unten scrollen: `.tb-body.tb-body-page`
    hatte `overflow:hidden !important` und `touch-action:pan-x pinch-zoom` (kein senkrechtes Wischen). Jetzt im Zoom und bei Handy quer `overflow:auto`, `touch-action:pan-x pan-y`;
    im Tracker scrollt im Zoom die ganze Fläche (der innere Rahmen `.tb-habits-wrap` hat dann keine feste Höhe). Getestet mit echten Touch-Gesten per CDP (`touchtest.py` →
    `eWolfe-Skripte/t2161.py`): Wischen scrollt, Zoom bleibt nach dem Loslassen. Wichtig für Tests: programmatisches `scrollTop` geht auch bei `overflow:hidden` – immer mit Touch prüfen.
- **2.17.0 (15.11.2026) Neue Designs „CCA · Dunkel“ und „CCA · Hell“ (Wunsch der Nutzerin, Vorlage: CCA-Wachstums-Assessment, `Eingang/Eingang 15.11.2026/…pdf`;
    die Cash Club Academy hat der Nutzung von Logo und Name zugestimmt – Aussage der Nutzerin 15.11.2026):**
    - **Nur für Betreiberinnen:** `ewolfe_design` = `cca` | `ccalight` gilt nur, wenn `ewolfe_cca_ok` = '1' (sonst A Gentleman's Study, Kopf-Skript). Der Merker wird in
      `coachLoad` aus `app_admins` gesetzt/gelöscht (`ccaSetAllowed`; verliert ein Gerät die Berechtigung, springt es auf `biz` zurück). Die Knöpfe (`DESIGNS_CCA`) stehen nur in
      den Einstellungen und nur mit Merker, nie in der ersten Auswahl. Keine E-Mail im Code.
    - **Aufbau:** `CCA`/`CCA_LIGHT`, `BIZ` ist auch wahr (Bilder, Trophäen usw. von A Gentleman's Study, bis eigene kommen); Klassen `theme-biz theme-cca` (+ `theme-cca-light`).
      CSS-Block „the CCA designs“ am Ende des CSS: Variablen (Dunkel: #0a0a0a, Panels #141414, Text #f4f2ec, Gold #c8a04a/#d9bc5f, Verlauf `--cca-gold`; Hell: #f4f2ec, Weiß,
      Text #141414, Gold #a8822e/#8a6a24), Überschriften Manrope 800 in normaler Schreibung, Unterüberschriften kleine gesperrte Großbuchstaben in Gold, Hauptknopf
      Goldverlauf, Daten/Fußzeilen JetBrains Mono. Die Didot-Regel von AGS gilt nicht in CCA (`:not(.theme-cca)`). Rad-, Vergleichs-, Teilen- und Persönlichkeitsrad-Farben
      haben einen CCA-Zweig. Intro zeigt das CCA-Logo `img/cca/logo.webp` (aus dem PDF freigestellt).
    - **Bibliothek nur schlicht** (`libSimple()` immer wahr, Umschalter und Einstellungs-Abschnitt ausgeblendet); Trophäen, Ränge usw. zählen wie immer im Hintergrund.
    - Schriften lokal: `fonts/Manrope-latin(ext).woff2`, `fonts/JetBrainsMono-latin.woff2`, Lizenzen in `fonts/LICENSES/`.
    - **Offen:** eigene Bilder (Achtsamkeit, Impulskarten, schlichtes Regal, Klemmbrett, Papier, Cover) – Prompts: `Ausgang/Ausgang 15.11.2026/CCA-Design – Bild-Prompts …md`.
- **2.17.1 (15.11.2026, Video `IMG_1270.mov`):** Tracker-Zoom hochkant: das Brett (`.hb-v2 .hb2`) war an die Bildschirmhöhe gebunden, im Zoom wuchs nur der Rahmen samt dem Tagebuch dahinter – es sah aus, als scrolle das Tagebuch. Jetzt im Zoom `.hb2` 100 % breit, das hervorlugende Tagebuch ausgeblendet. Test `hz.py` (CDP-Touch): Brett wird groß, scrollt bis „KW“.
- **2.18.0 (15.11.2026) Kontraste in CCA, Zoom auf dem Lebensrad (Wünsche der Nutzerin):**
    - **Kontrast-Messung** `t2180-kontrast.py` (eWolfe-Skripte): öffnet in CCA Dunkel/Hell alle Seiten und Fenster (Start, Bereiche, Vergleich, Bereichsfenster, Persönlichkeit,
      Ziele, Ziel-Formular, Bibliothek, Cover, Tracker, Tagebuchseite, Werkzeuge, Achtsamkeit, Impulskarte, Einstellungen, Dialog) und meldet Text unter 4,5 : 1 (groß 3 : 1).
      Achtung: Text auf Bildern (Klemmbrett, Karten) und auf Goldverläufen meldet es fälschlich (Verläufe zählt es nicht als Hintergrund).
    - Behoben: CCA Hell hatte weiße Schrift auf Gold (Hauptknöpfe) → dunkle Schrift; Gold für Text dunkler (`--gold` #8f6d26, `--gold-text` #6f5419); Vergleichsfenster,
      Satz, Legende, Design-Untertitel, Fußzeilen, Hinweise in `--ew-text`; Tagebuch/Gewohnheiten-Umschalter; Zeilennamen der Ziele-Tabelle (#6b4f17). Dunkel: gedämpfte
      Schrift 74 % statt 66 %. **Vergleich:** drittes Rad in Kupfer (Dunkel #d2753a, Hell #b4552a) statt Grau.
    - **Zoom auf dem Lebensrad** (alle Designs, `homeZoom`, `homeZoomSet`): zwei Finger auf `.scene-stage` (bis 3×), die Bühne behält ihre Höhe und scrollt (`.home-zoomed`),
      Knopf „100 %“ (`#home-zoom-reset`), Strg + Mausrad; `renderScene` und Seitenwechsel stellen zurück. Test `t2180-radzoom.py` (CDP-Touch, fünf Designs).
- **2.18.1 (16.11.2026):** CCA: Tagebuch immer auf dem schlichten Papier von A Gentleman's Study (`tb-paper-plain` bei `CCA`, Papierwahl in den Buch-Einstellungen ausgeblendet); Tracker nur das Papier des Gentleman-Klemmbretts (`.hb2-img` per `clip-path` auf die Papierfläche 19,7/6,2/5,6/6,1 % geschnitten, Brett, Klammer und Tagebuch dahinter weg); Leiste unten deckend.
- **2.19.0 (16.11.2026) Persönlichkeitstest mit sechs statt fünf Antworten (Wunsch der Nutzerin: bei fünf weicht man in die Mitte aus):**
    `PERSONA_STEPS` = 6 (gar nicht · nicht · eher nicht · eher · ja · voll; `scale6`/`scaleShort6` de/en), keine Mitte. Jeder Entwurf und jedes Ergebnis merkt sich
    seine Skala (`steps`, fehlt = 5): alte Ergebnisse und ein mit fünf Antworten begonnener Test bleiben gültig und werden mit `personaScore(ans, steps)` auf 0–100 %
    gerechnet ((Mittel − 1) / (steps − 1)). Neue Tests (`personaNewDraft`) starten mit sechs. `.persona-scale.s6`: größte Kreise außen, kleinste in der Mitte.
    Hinweis: Die BFAS-Fragen sind für eine Fünferskala entwickelt; Prozentwerte sind zwischen beiden Skalen vergleichbar, aber nicht völlig gleich.
    Tests `t2110.py` (auf sechs umgestellt) und ein Rückwärts-Test (alter Entwurf mit fünf Antworten → 5 Knöpfe, richtige Werte).
- **2.20.0 (16.11.2026) Lebensfreude als Regler (Wunsch der Nutzerin, Vorschau `vorschlag/regler.html`, nicht im Commit):** statt der fünf Sonnen zum Antippen
    ein Regler 1–100 (`areasJoyHtml`, `areasJoy(el)`, Klasse `range-joy`, Wert in `areasDraft.joy` wie bisher). Der Knopf ist die Sonne, ohne Rand und ohne Schein,
    wächst mit dem Wert (`--ks` = 38 px + 0,18 px je Prozent, über `--n`). A Mystery World: die goldene Sonne `img/icons/ico-freude.webp`; alle `theme-biz`-Designs
    (Gentleman, Lady, CCA): Sonne in Goldbronze #dca54a mit gefülltem Mittelkreis (Daten-URL im CSS) auf einem Leinen-Kreis #ece7d8. Unberührt steht der Regler blass
    (`.untouched`, Deckkraft 0,45) beim erwarteten Wert und zählt nicht; erst Bewegen setzt die gespürte Freude. Zurücknehmen geht nicht mehr (früher: Sonne nochmal
    antippen). `JOY_SUNS` wird nicht mehr benutzt. Test `t2200.py` in `eWolfe-Skripte` (drei Designs, Chromium + WebKit, 820/390).
    **2.20.1:** Freude-Text (`areasText.freude`) ohne „Regler“: „Sie lässt sich nicht einfach herbeiführen – …“ (en „made to happen“), Wahl der Nutzerin.
- **2.20.2 (16.11.2026) Hunde, Plakette, Lady-Größe (Wünsche der Nutzerin, Vorher/Nachher `vorschlag/hunde-*.png`):** Der Hund ist ein eigenes Element in
    `.shelf-unit` (`dogHtml`, nicht mehr in `animals` im Trophäenteil) und sitzt/liegt **rechts neben** dem ganzen Möbel (auch neben der Vitrine ab Stufe 6), nie davor
    (`.shelf-unit > .shelf-dog` `left:100%`). 15 % kleiner (16 kg, schlank, mittelgroß: Kopf sitzend ≈ 60 cm statt 72): sitzend 28,9 % (Mystery 31,5 %), liegend 10,6 %
    (Lady 17 %, Mystery 11,9 %) der Regalhöhe. Büste bzw. Fuchs rücken nach rechts (`.lib-row.has-dog|has-dog-lying .lib-dress-spot` margin-left 0,10/0,12, Lady liegend 0,18 `--lh`).
    **A Mystery World:** Plakette nicht mehr unter dem Regal auf dem Boden, sondern auf dem Sockel des Bücherteils wie in den anderen Designs (`plaqueStyle`, `PLQ_MID`).
    **Lady 1,77 m statt 1,72 m:** `--dh` 0,767 statt 0,745 × Regalhöhe. Test `t2202-hunde.py` in `eWolfe-Skripte` (WebKit, drei Designs, Stufe 5/6, Mo/Sa).
- **2.20.3 (17.11.2026) Teilen-Bild und alle Lady-Broschen neu:** Trophäe teilen (`trophyShareBlob`): Bild und Text als ein Block mittig zwischen Rahmen
    oben und Datum (längster Text: 2 Zeilen Titel, 3 Zeilen Beschreibung). **Alle sechs Lady-Broschen neu** (`rt2/brooch-q1…q6`, Bilder der Nutzerin von ChatGPT,
    je Brosche ein Bild 1254 px; 1, 2, 4, 5 echtes durchsichtiges PNG, 6 vor Grün; 3 (Rosenkörbchen mit Diamant in der Schleife, 2.20.4) vor Schwarz, freigestellt mit `keyblack.py`, freigestellt mit `keyprep.py` in `eWolfe-Skripte`, 700 px, Veilchen nur in Lila =
    Wahl der Nutzerin). Die alten `brooch-n*` bleiben für Tagebuchseiten. **Regel für neue Bilder:** zuerst ein echtes PNG mit Durchsichtigkeit bestellen, sonst
    einen kräftigen Farbgrund (Grün/Cyan/Magenta), nie Grau bei Silber, Glas, Perlen. Prompts: `Ausgang/Ausgang 16.11.2026/Broschen … – Prompts mit durchsichtigem Hintergrund.md`.
- **2.21.0 (17.11.2026) Coach-Bereich „Gespräch“** (auf Branch `coach-gespraech` gebaut, auf Wunsch der Nutzerin direkt in `main` übernommen, ohne Pull Request):
    Fünfter Reiter beim Klienten (`coachClientRender`, `coachTalkHtml`, `coachTalkBind`; en „Session“), mit Zahl der offenen Themen am Reiter (`coachOpenCount`, `.coach-badge`).
    Hinweis „Nur für dich sichtbar. {Name} sieht deine Notizen nicht.“; Themen mit Kästchen („✓ angesprochen am …“, „x von y angesprochen“), bearbeiten (✎, Dialog) und löschen (✕);
    „Eigenes Thema …“ mit Plus oder Enter; Notiz zum Gespräch mit Datum (speichert beim Tippen); „Gespräch speichern“ legt Notiz + abgehakte Themen unter „Frühere Gespräche“
    (aufklappbar, neueste oben, einzeln löschbar), nicht abgehakte bleiben. **„＋ Als Thema merken“** (`coachMarkBtn`/`coachMarkBind`, Meldung `coachToast`) bei jedem Bereich des
    neuesten Lebensrads (`coachWheelMarksHtml`, Ist/Wunsch in %), jedem Ziel (aktiv und erreicht), jeder Gewohnheit (Tage der angezeigten Woche) und jedem der fünf Grundzüge
    (`coachPersonaMarksHtml`, nur die Werte). Schlüssel je Herkunft (`w:`/`g:`/`h:`/`p:`) verhindern Doppeltes: ein offenes Thema zeigt „✓ Gemerkt“; nach dem Speichern kann man neu merken.
    **Daten:** `state.coachNotes = { [link id]: { who, topics, note, sessions, kept } }` in den eigenen Daten des Coaches (`coachNotesOf`, `coachNotesMerge`: je Liste nach id, neueres `mt`
    gewinnt) – synchronisiert und verschlüsselt wie alles (`syncPayload`, `syncNormalize`, `syncApplyState`, `mergeBackupInto`, `localIsPristine`, `delApply`, `delReviveAll`), nie im
    Ausschnitt des Klienten (`coachPayload` unverändert), keine neue Supabase-Tabelle, `syncNow()` unverändert. Grabsteine `ct:` Thema, `cs:` Gespräch, `cn:` alle Notizen einer Verbindung.
    Beim Löschen aller Notizen bleibt ein leerer Platzhalter, sonst gälte ein Coach ohne andere Daten als „leeres Gerät“ und lüde die Löschung nie hoch (Regel 2); `delApply` räumt ihn weg.
    **Teilen beendet (Variante C, Entscheidung der Nutzerin):** beim nächsten Öffnen des Coach-Bereichs fragt die App je Klient einmal „Behalten“ / „Löschen“ (`coachNotesAskEnded`,
    Löschen mit zweiter Rückfrage); behaltene stehen unter „Notizen zu beendeten Verbindungen“ zum Lesen (`coachEndedRender`) mit „Notizen löschen“. Der Name kommt aus `who`
    (gemerkt beim Ansehen, weil der Ausschnitt beim Beenden gelöscht wird). Reiter brechen auf dem Handy um (fünf passen nicht in eine Zeile).
    Test `t-coach-gespraech.py` in `eWolfe-Skripte` (nachgebautes Supabase, Admin + Coach mit zwei Geräten + Klientin, Chromium + WebKit, 34 Prüfungen, Bilder in drei Designs).
    Hinweis Test: Solange das Coach-Fenster offen ist, gleicht ein Gerät nicht ab (Regel 4) – erst beim Schließen.
- **2.22.0 (18.11.2026) Kalender-Titel, Steckbrief und Termin, Coach-Lizenz (Wünsche der Nutzerin):**
    - **Kalendereinträge ohne „eWolfe“, selbst benennbar:** ein Helfer für alle (`icsDownload(title, start, minuten, { rrule, url, uid, alarm })`, `icsEsc`, Dateiname = Titel).
      Tägliche Erinnerung: Feld „Titel im Kalender“ im Fenster (`#remind-name`, vorausgefüllt „Zeit für Achtsamkeit“, eigener Titel je Gerät `ewolfe_remind_title`);
      Lebensrad alle drei Monate: erst Frage nach dem Titel (`wheelRemindCalendar` ist jetzt async, `ewolfe_wheel_remind_title`). Der Link zur App bleibt im Eintrag.
    - **Coach: Steckbrief und nächster Termin** im Reiter „Gespräch“ (`coachPlanHtml`/`coachPlanBind`, aufklappbar „Steckbrief und nächster Termin“): Anliegen/Auftrag, Beginn,
      Sitzungen bisher „n von m“; Termin mit Datum, Uhrzeit, Dauer 30/45/60/90 und „Titel im Kalender“ (vorausgefüllt `coachDefTitle` = „Anna Coaching 3/10“, frei änderbar, ein eigener
      Titel bleibt beim Zählen), „In meinen Kalender“ = .ics mit Erinnerung 15 Min. vorher, sonst nichts über den Coachee (kein Anliegen, kein Link). Oben „📅 Nächstes Gespräch: …“.
      „Gespräch speichern“ zählt die Sitzungen +1 und leert Datum und Titel (Uhrzeit/Dauer bleiben). Daten in `coachNotes[link].profile` / `.next` (neueres `mt` gewinnt). Kein Google/Outlook-Anschluss (bewusst: Server, OAuth, E2E).
    - **Coach-Lizenz** (Supabase-Migration `coach_license`, live seit 18.11.2026): Der Code schaltet nur frei, die Lizenz hängt am Coach-Konto: `coaches.paid_until` (null = ohne Ablauf).
      `coach_codes` neu: `for_name`, `for_email`, `months` (Laufzeit ab Einlösen, 1–24 in der App), `expires_at` (30 Tage einlösbar), `sent_at` (beim Kopieren, `admin_code_mark_sent`),
      `revoked_at` (`admin_code_revoke`, nur nicht eingelöste). `coach_redeem`: gesperrt → `code_revoked`, abgelaufen → `code_expired`, setzt `paid_until` = jetzt + Monate (zweiter Code eines
      Coaches verlängert und stuft die Plätze um; derselbe Code noch einmal verlängert nicht). **14 Tage Schonfrist** (`ew_coach_ok`): danach keine neuen Einladungen (`license_expired`),
      Klienten können sich nicht verbinden (`coach_expired`), und die Leserechte des Coaches auf `coach_shares` sind per RLS gesperrt – nichts wird gelöscht, nach Verlängerung geht es weiter.
      Admin („Coach-Codes verwalten“, `coachAdminRender`): Code erstellen mit Name, E-Mail, Plätzen 5/10/20/40, Laufzeit; Liste der Coaches (`admin_coach_list`: Name, E-Mail, Plätze, belegt,
      bezahlt bis, Warnung bald/abgelaufen) mit +1 Monat, +1 Jahr, Datum … (`admin_coach_extend`) und Plätze … (`admin_coach_slots`); Codes mit Status (erstellt, verschickt, einlösbar bis,
      eingelöst, gesperrt, abgelaufen). Coach-Bereich zeigt „Lizenz: n Plätze · bezahlt bis …“ und Hinweise (`coachLicState`, `coachLicHtml`: bald ab 30 Tage vorher, Schonfrist, gesperrt).
      **Später Stripe/Paddle:** die Zahlung setzt nur `paid_until` (z. B. per Webhook/Edge Function), die App muss nichts weiter wissen.
    - Tests in `eWolfe-Skripte`: `t-lizenz.py` (17 Prüfungen je Browser; braucht daneben `tlic.py`, denselben Inhalt – `t-coach-gespraech.py` lädt daraus das nachgebaute Supabase), `t-coach-gespraech.py` (erweitert um Kalender und Steckbrief), `t2110.py` an die neue Admin-Seite angepasst.
- **2.22.1 (18.11.2026):** A Lady's Conservatory: auf den Tagebuchseiten das dunkle Rot der App (Burgund #7A0B25) statt Pink/Himbeere (`html.theme-retreat .tb-page`
    setzt `--rt-sage-d` und `--gold` auf Burgund; Erfolge `--tw-s`), Wunsch der Nutzerin: Pink war auf dem Papier zu hell. Vorher/Nachher `vorschlag/lady-tagebuch-rot.png`.
    Übung „Dankbarkeit am Abend“ heißt jetzt „Dankbarkeit“ (en „Gratitude“, `exGratTitle`), weil man sie auch morgens machen kann.
- **2.23.0 (18.11.2026) Trophäen wieder im Vordergrund, Impulskarte bei jedem Öffnen, Dankbarkeit im Tagebuch zählt (Feedback und Wünsche der Nutzerin):**
    Beim Öffnen der App kommt **genau eine Sache** nach vorn (`startNewsShow` vor `maybeShowImpulseCard` in der Startfolge): ein neuer Rang (Aufstiegs-Satz als Meldung),
    sonst eine neue Trophäe groß im Trophäen-Fenster („Neue Trophäe!“, Ins Tagebuch, Teilen) – bei mehreren **eine pro Öffnen, die älteste zuerst** –, sonst die Impulskarte,
    die jetzt **bei jedem Öffnen** kommt (nicht mehr einmal am Tag; der Merker `ewolfe_impulse_day` sperrt nicht mehr). Eigene Listen, was beim Start schon gezeigt wurde:
    `ewolfe_trophies_start`, `ewolfe_level_start` (beim ersten Mal nach dem Update gilt alles Vorhandene als gezeigt – keine Flut). Die leise Zeile in der Bibliothek bleibt;
    die beim Start gezeigte Trophäe leuchtet dort (`libGlow`). Schalter in den Einstellungen → Bibliothek: „Neue Trophäen und Ränge beim Öffnen der App zeigen“ (`state.settings.startNews`, je Gerät).
    **Dankbarkeit im geführten Tagebuch** (die drei Zeilen „Dafür bin ich dankbar“, `page.guided.dank0–2`, nicht in Notizbüchern) zählt für die Dankbarkeits-Trophäen wie die Übung,
    höchstens einmal am Tag (`gratDiaryTs` in `trophyEvents`); gilt rückwirkend. Test `t2230-start.py` in `eWolfe-Skripte` (Chromium + WebKit, 10 Prüfungen).
- **2.23.1 (20.11.2026) Lady-Kleider aussortiert (Wunsch der Nutzerin, Übersicht `vorschlag/lady-kleider-alle.png`):** aus dem Wechsel (`ladyDressKind`) genommen:
    Schluppenbluse (`bow-slingback2`), Matrosen-Jeans (`sailor-jeans`) und das Pfingstkleid (`pentecost2`; Pfingsten trägt jetzt das Alltagsoutfit). Herbst/Winter
    nur noch `embroidered-cardigan`, `military`. Military soll neu kommen (Rock mindestens 25 % weniger weit; Prompt im Chat vom 20.11.2026). Bilder bleiben im Ordner.
- **2.23.2 (20.11.2026) Lady-Adventskleid, Pfingsten (Wünsche der Nutzerin):** 1.–23.12. rote Militärjacke mit grünem Samtrock und Stechpalmen-Stickerei
    (`rt2/dress-advent`, aus „Eingang/Rote Jacke und grüner Samtrock.png“, war schon durchsichtig: nur zugeschnitten auf 1100 px Höhe, `DRESS_BF.advent` 0,84,
    Brosche wie Military). Pfingstsonntag/-montag das Weiß bestickte (`embroidered-white`), das dafür aus dem Sommer-Wechsel fällt (Sommer: Burgund, zwei Blusen).
    Versuche, Kleider per Prompt in den 50er-Jahre-Stil zu bringen, hat die Nutzerin verworfen. Bild: `vorschlag/lady-advent-pfingsten.png`.
- **2.23.3 (20.11.2026):** Military (`military`) aus dem Wechsel (Wunsch der Nutzerin). Herbst/Winter-Alltag nur noch Bestickt mit Strickjacke (`embroidered-cardigan`), Frühling dazu die drei Sommer-Outfits.
- **2.23.4 (20.11.2026) Lange Lady-Kleider gleich groß wie der Alltag (Hinweis der Nutzerin):** Kariert, Seladon, Smaragd reichen bis zum Boden (`--bf` 0,99), die Figur war dadurch ~15 % größer (Kopf des Ständers 66 px höher). Jetzt `--dh` × 0,86 für `dress-plaid|celadon2|emerald2|celadon|emerald`; Kopf auf gleicher Höhe, Hund passt sitzend und liegend. Neue Kleider immer an der Höhe des Ständerkopfs prüfen. Bild `vorschlag/lady-lange-kleider.png`.
- **2.23.5 (21.11.2026) Alle Lady-Schneiderbüsten gleich (Hinweis der Nutzerin: „alle haben andere Proportionen“):** In den Bildern steckten zwei Büsten-Größen (Blusen, Advent, Seladon, Smaragd ~20 % größer auf kürzerem Ständer). Alle neun Outfits neu als `rt2/dress-<datei>-p.webp` (`RT_DRESS_FILE` per `Object.assign`): Hals gleich breit (46 px), Ständerkopf gleich hoch, Füße auf derselben Linie (y 930); zu kurz → Holzstab verlängert, zu lang → Rock gestaucht (höchstens 10 % der Höhe), Schuhe unverändert. Kariert steht ~2 % höher (sonst zu stark gestaucht), Grau an den Schuhen entfernt. `DRESS_BF` je `-p`-Bild (0,845, Kariert 0,891), die Regel `--dh` × 0,86 von 2.23.4 entfällt. Broschen neu gesetzt (`.dress-<art>` `--bx/--by`); von Hand verschobene Broschen merken sich ihre Lage jetzt je Bild (`broochKey`), starten also neu. Skripte `norm.py` (Angleichen), `degrey.py` (Grau an Schuhen) in `Lebensrad APP/eWolfe-Skripte/`. Bild `vorschlag/lady-bueste-gleich.png`.
- **2.23.6 (27.11.2026) Wünsche der Nutzerin:** Freude-Sonne in Gentleman, Lady und CCA immer fest in Bronze und obenauf – auch unberührt (die Deckkraft 0,45 gilt dort nicht mehr); „unberührt“ zeigt sich stattdessen an der leeren Spur (`.range-joy.untouched` ohne Füllung). Mystery unverändert.
    Atemgeräusch in Box Breathing und 4-7-8 15 % lauter gegenüber der Musik (`BREATH_VOL` 1,05 × 1,15). Neues aufklappbares Kästchen „Wofür ist sie gut?“ (`mediUseHtml`, `mediToggleUse`, `info.use` in `mediBoxInfo`/`ex478Info`, Titel `mediUseHead`, de/en) über „Mehr über die Übung“, immer zu, bis man es öffnet: Box = ruhige Wachheit, vor Prüfungen/Gesprächen; 4-7-8 = Runterkommen, abends/Einschlafen, eher nicht vor wichtigen Aufgaben, bei Schwindel kürzer zählen (3-5-6). Texte selbst geschrieben nach einer von der Nutzerin gefundenen Erklärung (fachlich geprüft, „macht müde“ abgeschwächt).
- **2.24.0 (2.12.2026) Karte des Tages (Wunsch der Nutzerin: Adventskarten kamen nur einmal und waren beim Start nicht teilbar):** Die erste Karte eines Tages ist die
    Karte des Tages (`impulseDayCard`, je Gerät `ewolfe_impulse_daycard` = `{ day, id }`, Tag über `dayKey`): an Feiertagen und im Advent die Feiertagskarte (`holidayCardToday`),
    sonst eine gezogene. Sie kommt bei **jedem Öffnen** der App (`maybeShowImpulseCard` → `impulseShowDay('start')`) und auf der Achtsamkeits-Seite (`impulseOpen`).
    `impulseDraw` zieht nur noch normale Karten (nie die Feiertagskarte). **Wischen** in beiden Ansichten: nach links = neue Karte, nach rechts = zurück (`impulseHist`, Karte für
    Karte bis zur Tageskarte, dort bleibt sie). Das Ende des Wischens hört das Dokument (`impulseDrag`; mit der Maus endet es neben der Karte), ein Wischen schließt die Startkarte
    nicht (`impulseSwipeAt`, 0,5 s), Antippen schon. **Teilen und Tagebuch** jetzt auch auf der Startkarte. Hinweise `impulseSwipeHint`, neu `impulseTapSwipeHint`, `impulseIntroAgain`
    (de/en). Test `t2240-tageskarte.py` in `eWolfe-Skripte` (Advent = echtes Datum, gewöhnlicher Tag mit gestellter Uhr; Chromium + WebKit); `t2230-start.py` läuft weiter.
    Offen: auf iPhone/iPad prüfen, ob das Wischen mit dem Finger sauber geht; Richtung auf Wunsch tauschbar.
- **2.25.0 (7.12.2026) Offline-Modus (Wunsch der Nutzerin: die App soll auch ohne Internet gehen):** neue Datei `sw.js` (Service Worker), angemeldet in
    `swInit()` 3 s nach dem Start (nur http/https). Die Seite selbst (`index.html`) kommt immer zuerst aus dem Netz (Updates wie bisher sofort), nur ohne Netz
    aus dem Speicher (`ewolfe-shell-v1`, gespeichert unter der Ordner-Adresse). Bilder, Schriften, Manifeste: aus dem Speicher und im Hintergrund erneuert
    (`ewolfe-assets-v1`, stale-while-revalidate). Supabase und alles Fremde geht nie durch den Cache. Audio/Video in Stücken (Range) bleibt beim Browser:
    **Meditations-Audios brauchen weiter Internet**. Die Seite schickt dem Service Worker die Liste aller schon geladenen Dateien (`ew-cache`, gleich und nach
    20 s noch einmal), damit sie ab dem ersten Start offline da sind. Anmeldung: ohne Netz bleibt man angemeldet (Netzfehler = Status 0, kein Abmelden),
    der Sync wartet und läuft beim `online`-Ereignis. Neu anmelden geht ohne Netz weiterhin nicht (gewollt). Neue Cache-Namen (`-v2`) räumen alte weg.
    Test `t2250-offline.py` (Chromium: ohne Netz starten, angemeldet bleiben, Daten/Bilder/Schrift, Eintrag ohne Netz, wieder online → Sync, zweites Gerät;
    WebKit: Server angehalten → App startet aus dem Speicher). **Achtung für alle Tests in WebKit:** unter dem Service Worker fängt `ctx.route` Supabase nicht
    mehr ab (Anfragen gehen an den echten Server, der die Test-Anmeldung ablehnt) → in WebKit-Tests `new_context(service_workers='block')` setzen;
    `set_offline` lädt in WebKit gar keine Seite. Offen: auf iPhone/iPad prüfen (zum Home-Bildschirm, Flugmodus).
- **2.25.1 (7.12.2026) Adventskarte 7. Dezember neu (Wunsch der Nutzerin):** `HOLIDAY_CARDS.adv7` statt „Mach heute einen Spaziergang und such dir drei
    schöne Lichter.“ jetzt „Achte heute auf drei Lichter, die dir begegnen – eine Kerze, ein Fenster, ein Lächeln.“ (en: „Notice three lights you come across
    today – a candle, a window, a smile.“). Gewählt aus drei Vorschlägen (Fassung C): geht auch ohne Spaziergang, „Lächeln“ leitet zur Lucia-Karte (13.12.) über.
- **2.26.0 (9.12.2026) Coach-Bereich groß, Themen gegliedert, Notiz je Thema (Wünsche der Nutzerin):** Auf dem Rechner (ab 900 × 560 px) ist das
    Coach-Fenster fast bildschirmgroß (`#coach-modal .coach-modal`: Breite 100vw − 64 px, Höhe 100 % − 40 px). Im Reiter „Gespräch“ stehen die gemerkten
    Themen in Gruppen (`COACH_TGROUPS`, `coachTopicGroup` nach dem Schlüssel `w:`/`p:`/`g:`/`h:`, sonst eigenes Thema): Zum Lebensrad, Zur Persönlichkeit,
    Zu den Zielen, Zum Habit Tracker, Eigene Themen (dort auch das Eingabefeld für neue). Das Thema ist die Überschrift (fett), darunter ein eigenes
    Notizfeld (`topic.note`, wächst mit, speichert wie die Gesprächsnotiz mit `mt` – reist im Sync mit, `coachNotesMerge` nimmt das ganze Thema nach `mt`).
    Bei Zielen steht der Bereich klein unter dem Thema. „Gespräch speichern“ nimmt die Notiz je Thema in das Gespräch mit; „Frühere Gespräche“ zeigen
    Thema als Überschrift und Notiz darunter. Die allgemeine „Notiz zum Gespräch“ bleibt. Nach beendeter Verbindung: Notizen nur zum Lesen.
    Test `tcoach.py` (Chromium + WebKit, Rechner und Handy: Notiz speichern, bleibt nach Abhaken, eigenes Thema in „Eigene Themen“, Gespräch speichern
    mit Notiz, frühere Gespräche, beendete Verbindung ohne Eingabefelder, keine Fehler).
- **2.26.1 (9.12.2026) Name der Klientin anklickbar (Wunsch der Nutzerin):** im Coach-Bereich öffnet ein Tipp auf den Namen (`.coach-namebtn`,
    `data-view`) die Person wie „Ansehen“; bei aufbewahrten Notizen beendeter Verbindungen öffnet der Name die Notizen (`data-notes`). Getestet in
    Chromium und WebKit (`tname.py`, Supabase-Antworten im Browser nachgebaut).
- **2.27.0 (10.12.2026) Aufgaben vom Coach (Wunsch der Nutzerin, ohne auf die Coaches zu warten):** im Reiter „Gespräch“ neuer Abschnitt
    „Aufgaben bis zum nächsten Gespräch“ (Art: Gewohnheit täglich/wöchentlich – höchstens 40 Zeichen wie im Habit Tracker – oder Aufgabe, dazu freiwillig
    ein „Warum“). Sie gehen mit „Gespräch speichern“ hinaus (`coachTasksDeliver`, versiegelt mit `coachSeal` für den Schlüssel der Coachee,
    RPC `coach_tasks_set` → `coach_shares.tasks`); das Gespräch merkt sich „Mitgegeben“. Die Coachee bekommt automatisch einen eigenen Schlüssel
    (`coachTasksFetch` → `coach_client_key`, `coach_links.client_pub/client_priv`, privat mit ihrem Datenschlüssel verschlossen) – niemand sieht oder tippt
    etwas. Bei ihr: Karte „Von deinem Coach“ beim Ankommen bzw. beim Start vor der Karte des Tages (`coachTasksShowNew`), je Aufgabe „In den Habit Tracker“
    (Gewohnheit, Grenzen 8/3 beachtet) oder „Ins Tagebuch“ (`tbAppendBlock`) / „Ins Notizbuch“ (neue Seite mit der Aufgabe als Überschrift und Datum; ohne
    Notizbuch wird eins angelegt); Liste „Von deinem Coach“ oben auf der Seite Ziele (`#coach-tasks-wrap`, abhaken, löschen), Hinweis in Einstellungen → Coach.
    `state.coachTasks` gehört zu ihren eigenen Daten (Sync, Backup, Löschmarke `kt:`) und bleibt nach dem Coaching („Aus deinem Coaching mit … (bis …)“,
    `coachTasksEndCheck`). Der Coach sieht im Ausschnitt nur Ort und Erledigt (`coachTasksStatus`, bei Gewohnheiten Tage der letzten Woche), nie Geschriebenes.
    Coach-Seite: `coachNotes[link].tasks` (Löschmarke `ck:`). Datenschutzerklärung de/en ergänzt. Supabase-Migration `coach_tasks` (Spalten + 2 Funktionen).
    Test `ttasks.py` (Chromium + WebKit, Rechner und Handy: Entwurf, Senden versiegelt, kein doppeltes Senden, Empfang, Karte, Habit Tracker, Notizbuch,
    Tagebuch, Liste, Erledigt, Sync/Löschung, Ende des Coachings, Stand beim Coach; drei Designs angesehen).
- **2.27.1 (10.12.2026) – Aufgaben kommen von selbst an:** Die Coachee bekommt ihren Schlüssel schon beim Verbinden mit dem Coach (`coachConnectOpen` → `coach_client_key`), ältere Verbindungen weiter beim ersten Öffnen (`coachTasksFetch`). Die App des Coaches schickt mitgegebene Aufgaben nach jedem Sync von selbst nach, sobald der Schlüssel da ist (`coachTasksDeliverAll`, höchstens einmal pro Minute, gleicher Stand wird nicht doppelt geschickt); „Gespräch speichern“ fragt ohne Schlüssel gleich beim Server nach. Niemand muss etwas noch einmal schicken. Test `tauto.py` (Chromium + WebKit).
- **2.28.0 (11.12.2026) – Aufgaben erst senden, wenn der Coach so weit ist (Wunsch der Nutzerin):** „Gespräch speichern“ schickt keine Aufgaben mehr; die Entwürfe merken sich nur ihr Gespräch (`sess`) und bleiben änderbar (✎, `coachTaskEdit`) und löschbar. Eigener Knopf „Aufgaben an {name} senden (n)“ unter dem Eingabefeld mit Rückfrage (`coachTasksSend`), danach nicht mehr änderbar. Unter „Frühere Gespräche“ stehen die Aufgaben des Gesprächs (Entwürfe mit „noch nicht gesendet“), alte Gespräche behalten ihre Kopie in `s.tasks`. In „Meine Klienten“ steht bei der Person „n Aufgabe(n) noch nicht gesendet“; ein Tipp darauf öffnet den Reiter „Gespräch“. Tests `tsend.py`, `tarea.py` (Chromium + WebKit, 390/1280).
- **2.28.1 (11.12.2026) – Gespräch nachträglich ergänzen (Wunsch der Nutzerin):** Unter „Frühere Gespräche“ hat jedes Gespräch den Knopf „✎ Notiz ergänzen“ (Fenster mit der bisherigen Notiz, Schreibmarke am Ende); gespeichert wird `s.note`, `s.edited`, `s.mt`, darunter steht „ergänzt am …“. Das Gespräch bleibt danach aufgeklappt (`coachSessOpen`). Test `tnachtrag.py` (Chromium + WebKit).
- **2.29.0 (12.12.2026) – Adventskranz auf dem Tischchen (Idee der Nutzerin: der Kranz stand in Mystery klein oben auf dem Regal, in Lady/Gentleman fehlte er):** Vom 1. Advent bis 20.12. steht links neben dem Regal (wo ab 21.12. der Baum steht) ein Tischchen mit dem Adventskranz, Tisch und Kranz **in einem Bild** (Perspektive stimmt, die Probe mit aufgesetztem Kranz schwebte), je Adventssonntag eine Kerze mehr: `img/rl2/advent-table-1…4` (Lady und Gentleman gleich: das eingelegte Achteck-Tischchen der Lady), `img/mw2/advent-table-1…4` (eigenes Tischchen im Faltpapier-Stil). `advTable` = `adventCandles() && !isTreeTime() && (BIZ || decorOn())`, Bild `.shelf-advent-table` (Höhe 42,6 % bzw. Mystery 46,2 % der Regalhöhe, Tisch selbst ≈ 31 %, `translateX(-104%)`), Zeile bekommt `.has-xmas` (Platz links). Das Lady-Rosentischchen weicht im Advent (`orchid` nur ohne `advTable`) und kommt nach Weihnachten zurück. Kranz oben auf dem Regal (`.shelf-wreath`) entfällt. Bilder von ChatGPT (Prompts `Ausgang/veraltet/Adventskranz-Tischchen`), freigestellt und auf gemeinsame Leinwand gelegt (Tisch in allen vier Stufen gleich groß, `align.py`); Mystery: Dochte der nicht angezündeten Kerzen um ⅔ gekürzt (`wick.py`, Wunsch der Nutzerin). Test `t2290-adventstisch.py` (drei Designs, Stufen 1–4, Baum ab 21.12., ohne Schmuck; Chromium + WebKit). Skripte in `eWolfe-Skripte/Adventskranz-Tischchen/`.
- **2.29.1 (13.12.2026) – Adventstischchen 30 % kleiner (Wunsch der Nutzerin: zu breit):** gleichmäßig verkleinert, nicht verzerrt: `.shelf-advent-table` Höhe 29,8 % (vorher 42,6 %), Mystery 32,3 % (vorher 46,2 %), Breite folgt von selbst (`width:auto`). Test `t2290-adventstisch.py` unverändert grün (36 Fälle).
- **2.30.0 (13.12.2026) – einfacher (Punkte 1 und 2 aus dem Ältestenrat „App einfacher machen“, `Ausgang/App-Analyse vereinfachen (12.12.2026)`) und Adventstischchen verschoben:** (1) Tagebuch nur noch ein Löschknopf: der Papierkorb auf dem Titelblatt; der große Knopf `.tb-del-book` unter „Jetzt schreiben“ ist weg (`tbDeleteBook` unverändert, fragt weiter nach). (2) Neues Lebensrad nur noch an einem Ort: Knopf „Neues Lebensrad erstellen“ (`#home-new-wrap`) direkt unter dem Rad, das Formular (`#home-areas`, jetzt gleich unter dem Knopf statt ganz unten) öffnet sich erst darauf (`areasStarted`), mit „Abbrechen“ (`areasCancel`); nach dem Speichern schließt es wieder. „Bewertung aktualisieren“ im Bereichsfenster öffnet dasselbe Formular beim jeweiligen Bereich (`openEvalModal(area)`). Erstes Lebensrad unverändert (das Formular ist die ganze Seite). Das alte Bewertungsfenster `#eval-modal` (seit 1.76.0 nie mehr geöffnet) samt `save-eval-btn`/`eval-restore-btn` und allen Verweisen entfernt. (3) Adventstischchen (2.29.2, nicht einzeln veröffentlicht): weiter links und etwas nach hinten (`translateX(-135%)`, `bottom:-1%`, Höhe 28,6 % / Mystery 31 %). Tests `eWolfe-Skripte/Vereinfachen/t2300-vereinfachen.py` (drei Designs, DE/EN, Chromium + WebKit, 12 OK) und `t2290-adventstisch.py` (36 OK).
- **2.31.0 (13.12.2026) – Ziele und Ereignisse nur noch an einem Ort (Punkt 3 aus dem Ältestenrat „App einfacher machen“):** Das Bereichsfenster zeigt Ziele, erreichte Ziele und Ereignisse nur noch an (kein Abhaken, kein ✕, keine Eingabefelder mehr) und hat je Reiter einen Knopf „Ziele bearbeiten ›“ / „Ereignisse bearbeiten ›“ (`detailToGoals`, öffnet die Ziele-Seite, bei Ereignissen gleich bei der Ereignis-Karte). Das alte Mehrfach-Formular für Ziele im Bereichsfenster (`renderGoalForm`, `goal-slots`, `goal-save-btn`, `completeGoal`, `deleteGoal`) ist entfernt; Ziele werden nur noch über das eine Ziel-Fenster der Ziele-Seite angelegt und geändert (`goalEditOpen`). Ereignisse: neues Fenster `#event-edit-modal` (`evEditOpen(id)`), auf der Ziele-Seite „+ Neues Ereignis“ in der Karte „Ereignisse im Überblick“; Tippen auf ein Ereignis öffnet es zum **Ändern** (neu, vorher ging das gar nicht) mit „Löschen“ (fragt jetzt nach, vorher löschte ✕ sofort). Ein Ereignis braucht mindestens einen Bereich (roter Hinweis unter den Bereichen, kein Extra-Fenster). Der Hinweis „Ein Ereignis verändert deinen Lebensrad-Wert nicht automatisch …“ ist jetzt auch auf Englisch (`evNote` war nie angeschlossen). Test `eWolfe-Skripte/Vereinfachen/t2310-ziele-ereignisse.py` (drei Designs, DE/EN, Chromium + WebKit, 12 OK), `t2300` weiter grün.
- **2.32.0 (13.12.2026) – Neues Tagebuch mit einem Tipp (Punkt 4 aus dem Ältestenrat „App einfacher machen“):** Das „+“ im Regal (`tbNewBookAsk`) fragt nicht mehr nach Art und Format, sondern legt sofort ein geführtes Tagebuch im Hochformat an (Cover nach dem Design) und öffnet gleich die erste Seite zum Schreiben (`tbNewBook(format, kind, write)` → `tbOpenFirstPage`). Art und Format stehen in den Tagebuch-Einstellungen (Zahnrad am Cover): „Art des Tagebuchs“ jetzt mit **Notizbuch**, neu die Zeile **„Format“ (Hochformat/Querformat)** – beides nur, solange das Buch leer ist (`tbBookEmpty`); danach bleibt wie bisher nur geführt/leer wählbar, ein beschriebenes Buch wird nie zum Notizbuch oder zurück (`tbSetKind`, neu `tbSetFormat`, auf dem Handy mit der bekannten Querformat-Warnung). Warntext angepasst („lässt sich nur ändern, solange das Buch noch leer ist“). Test `eWolfe-Skripte/Vereinfachen/t2320-tagebuch-ein-tipp.py` (drei Designs, DE/EN, Chromium + WebKit, 12 OK), `t2300`/`t2310` weiter grün.
- **2.32.1 (13.12.2026) – Neues Tagebuch: die Frage „geführt oder leer“ bleibt (Wunsch der Nutzerin):** Das „+“ fragt wieder nur nach der Art (Geführtes / Leeres Tagebuch, `diaryKindText`) mit dem Zusatz, dass Notizbuch und Querformat danach am Cover über das Zahnrad eingestellt werden (`diaryNewBookHint`); danach öffnet sich gleich die erste Seite. Abbrechen legt nichts an. `t2320` erweitert (Weg „leer“, Abbrechen), 12 OK.
- **2.32.2 (13.12.2026) – Beim Öffnen höchstens eine Meldung (Punkt 5 aus dem Ältestenrat):** Geprüft: Das gilt schon seit 2.23.0 – die Startkette zeigt genau eine Sache (Wunsch-Frage → Lebensrad-Erinnerung → neuer Rang/neue Trophäe, eine pro Öffnen → Coach-Aufgaben → Karte des Tages), `t2230-start.py` weiter grün; die Annahme des Rats („Karte und/oder Trophäe“) stimmte nicht. Einzige Lücke geschlossen: der Sync-Hinweis „Tagebuchseite auf zwei Geräten geändert“ (`syncConflictNote`) wartet jetzt, bis Karte oder Trophäe geschlossen ist (`afterStartNews`, höchstens 2 Minuten). Test `eWolfe-Skripte/Vereinfachen/t2322-start-eine-meldung.py` (Chromium + WebKit OK).
- **2.33.0 (13.12.2026) – Kleinigkeiten (Punkt 6 aus dem Ältestenrat, damit alle sechs Punkte erledigt):** Raum/Schlicht nur noch unter dem Regal – in den Einstellungen bleibt im Abschnitt „Bibliothek“ nur der Schalter für Neuigkeiten beim Öffnen (`renderLibViewSettings` ohne `libview-seg`/`t-libview-hint`); die Erklärung zu „Schlicht“ steht jetzt als Hinweis (title) am Knopf unter dem Regal. Impulskarte: geprüft, auf der Achtsamkeits-Seite gibt es schon nur einen Knopf (die kleine Karte, „Impuls für heute“ ist nur die Überschrift) – nichts geändert. Lebensfreude im Lebensrad-Formular: statt „–“ steht „noch offen“ / „not yet“ (`joyNone`), oben in der Zeile und am Regler. Test `eWolfe-Skripte/Vereinfachen/t2330-kleinigkeiten.py` (drei Designs, DE/EN, Chromium + WebKit, 12 OK), `t2300`/`t2310`/`t2320` weiter grün.
- **2.34.0 (14.12.2026) Mitgliedschaft mit Stripe vorbereitet (Wunsch der Nutzerin: alles fertig, sodass nur noch der Vertrag fehlt) – NICHT eingeschaltet, NICHT in Supabase eingespielt:**
    Entscheidung: Stripe direkt (Kleinunternehmer § 19, nur EU-Kundschaft, kein Merchant of Record), Gründungsmitglieder 39 €/Jahr (erste 100), regulär 49 €/Jahr, Gäste der Präsentation vom 14.12. 29 €/Jahr dauerhaft über einen Stripe-Aktionscode (Coupon −10 €, „forever“; Checkout `allow_promotion_codes`) (entschieden 14.12.), 14 Tage Testzeit,
    „gleich Mitglied werden“ möglich (bezahlt wird erst nach der Testzeit, Stripe `subscription_data.trial_end`). Coaches mit gültiger Lizenz (`ew_coach_ok`) und ihre verbundenen Coachees kostenlos (Coach-Test zugesagt).
    - **Datenbank** `supabase/migrations/20261214_billing.sql`: `billing_config` (Hauptschalter `enforce`, default false; `trial_days`, `launch_at`, Gründerplätze, Preise in Cent, `grace_days` 3), `billing_free`, `subscriptions`
      (nur die Funktion schreibt), `billing_events`; `ew_trial_end`, `ew_has_access`; **RLS auf `user_data`: INSERT/UPDATE nur mit Zugang, als WITH CHECK** (Fehler 42501 statt stillem „0 Zeilen“, das der Sync für einen
      Konflikt hielte); `billing_status()` für die App; Admin: `admin_billing_free`, `admin_billing_list`, `admin_billing_switch`. In der echten Datenbank in einer zurückgerollten Transaktion geprüft (Testkonten, danach nichts übrig).
    - **Funktion** `supabase/functions/billing/index.ts` (Deno, ohne Bibliothek, `verify_jwt = false`): `checkout` (Kunde anlegen, Gründer- oder regulärer Preis, Testzeit ≥ 48 h mitgeben, AGB-Zustimmung), `portal`,
      Webhook mit HMAC-Prüfung (5 Min.), doppelte Ereignisse ignoriert, `current_period_end` alt/neu (Item), sofortige Beendigung → bezahlt bis Ende. Geheimnisse nur als Supabase-Secrets. Test in Node mit nachgebautem Stripe/Supabase (21 Prüfungen).
    - **App:** Abschnitt „Mitgliedschaft“ in den Einstellungen (nur sichtbar, wenn eingeschaltet oder für Betreiberinnen als Vorschau mit Freizugängen und Hauptschalter), `billingOrder` (Preis, Zahlungsbeginn, zwei Häkchen, Links
      zu `BILLING_TERMS`/`WITHDRAWAL` – Entwürfe mit Platzhaltern – öffnen über dem Fenster), Rückkehr `?billing=ok` mit Dank, `billingWelcome` nach „Konto erstellen“, `billingLockMaybe` einmal je Start (Mitglied werden / Backup /
      Nur ansehen), Sync bei 42501: „Speichern pausiert“ ohne Wiederholungsschleife, „Verträge hier kündigen“ (§ 312k) → Stripe-Kundenportal, Konto löschen erst nach Kündigung. Ohne Migration (RPC fehlt) zeigt die App nichts.
    - Test `eWolfe-Skripte/Mitgliedschaft/t2340-mitgliedschaft.py` (29 Prüfungen, Chromium + WebKit). Anleitung für den Vertragstag: `Ausgang/Bezahlung mit Stripe (14.12.2026)/Anleitung – Mitgliedschaft einschalten.md`.
    - Offen (rechtlich): Verlängerung nach dem ersten Jahr (§ 309 Nr. 9 BGB), Stripe-Knopf „Abonnieren“ als Button-Lösung, Kündigungsknopf ohne Anmeldung.
- **2.34.1 (14.12.2026) Ehemalige Coachees: 14 Tage Übergang** (Grundregel der Nutzerin: Coachees immer kostenlos über den Coach, alle anderen zahlen, nach dem Coaching zahlt man selbst).
    - Migration `20261214_billing.sql` (noch nicht eingespielt): `ew_coachee_until(user)` = Ende der freien Zeit als Coachee – beendete Verbindung `ended_at + 14 Tage`,
      Lizenz des Coaches abgelaufen `paid_until + 28 Tage` (14 Schonfrist des Coaches + 14 Übergang), laufend ohne Ablauf unendlich. `ew_has_access` nutzt das statt
      „aktive Verbindung“, `billing_status` liefert `coachee_until`. Per SQL mit Rücknahme getestet (8 Fälle). Funktion `billing`: Bezahlbeginn bei Stripe erst nach `coachee_until`.
    - App: `billFreeEnd`, `billCoachingEnded`, Hinweis `billingCoachingEndedMaybe` einmal je Ende (`ewolfe_coaching_end_seen`), Text `billStCoachingEnded` in den Einstellungen.
      Test `Mitgliedschaft/t2341-coaching-ende.py`.
- **2.34.2 (14.12.2026) Einmal Gründungsmitglied, immer Gründungsmitglied** (Frage der Nutzerin: Gründerin nutzt eWolfe über ihren Coach, kündigt, kommt zurück).
    - Vorher Lücke: die Kasse gab den Gründerpreis nur, solange Plätze frei waren. Jetzt: `founder_ever` → Gründerpreis immer (kein neuer Platz). Der Gast-Gutschein
      (29 €) wird gemerkt (`subscriptions.coupon`, `coupon_off_cents`, nie vergessen) und bei der Rückkehr wieder angehängt (`discounts`, dann ohne Code-Feld).
      Webhook liest `discount` (alte API) oder `discounts` (neue, ggf. mit `expand[]=discounts` nachgefragt). `billing_status` liefert `founder_ever`, `coupon_off_cents`.
    - App: Bestellfenster „Schön, dass du wieder dabei bist! … deinen Preis von {p}“, Einstellungen mit eigenem Preis und `billFounderKeep`. Tests: Funktion 28/28, SQL mit Rücknahme, `t2341` erweitert, `t2340` 29/29.
- **2.34.3 (14.12.2026) Hinweis für zahlende Mitglieder beim Verbinden mit einem Coach** (`billingCoachHint`, nach „Mit Coach verbinden“): eWolfe ist jetzt kostenlos,
      die Mitgliedschaft läuft aber weiter, bis man kündigt (bezahlt bis …); Gründer verlieren ihren Preis nicht. Knöpfe „Mitgliedschaft behalten“ / „Zum Kündigen“ (Stripe-Portal).
      Nicht bei schon gekündigter oder ohne Mitgliedschaft. Test in `t2341`.
- **2.35.0 (14.12.2026) Persönlichkeitsrad: Grundlage erklärt, Wiederholen erst nach 18 Monaten** (Entscheidung der Nutzerin).
    - Klapp-Kasten „Worauf das Rad beruht“ auf der Persönlichkeits-Seite (`personaBasisHtml`, I18N `basisTitle/basisShort/basisText`): Big Five, zehn Teile nach DeYoung, Quilty & Peterson 2007, 100 Aussagen der BFAS aus dem IPIP (frei nutzbar, deutsche Fassung eWolfe), sechs Stufen ohne Mitte, kein klinischer Test.
    - `PERSONA_REPEAT_MONTHS = 18`: „Test wiederholen“ erst 18 Monate nach dem letzten Test (Seite + Ergebnisfenster), sonst Hinweis `repeatLater` mit Datum und „Vergleichen angedacht, aber noch nicht gebaut“. `PERSONA_COMPARE = false` blendet „Vergleichen mit“ aus (auch beim Coach); Code bleibt für später. Angefangene Durchgänge lassen sich weiter beenden.
    - Test `scratchpad/t2350.py` (Chromium + WebKit, alles ok) → Kopie in `eWolfe-Skripte/t2350-persoenlichkeit.py`.
    - Coach-Test-Codes vom 14.12.: `CA75H-URPV`, `CV74V-TZCJ` (je 10 Plätze, 1 Monat ab Einlösen + 14 Tage Schonfrist, einlösbar bis 13.01.2027, am 15.12.2026 verlängert bis 15.01.2027); Anleitungen in `Ausgang/Coach-Test – Anleitungen (14.12.2026)/`.
- **Noch offen (Datenschutz):** Speicher-Erinnerung (80 %/90 %), verschlüsseltes Backup + monatliche Erinnerung, Fotos einzeln
  im Supabase-Speicher; Platzhalter der Datenschutzerklärung füllen und rechtlich prüfen lassen; AVV und SMTP bei Supabase.

## Freude wächst aus dem Rad (seit 1.85.0) – ersetzt „Sechster Bereich Freude“ unten
- Das Lebensrad hat wieder **fünf** Ecken: `WHEEL_AREAS` (= `AREAS` ohne `freude`) für alles, was gezeichnet oder als Rad gezählt
  wird (Rad, Bereiche-Rad, Vergleich, Verlauf, Mini-Räder, Tagebuch-Bild, Schnappschüsse, Trophäen „alle besser“/„Angekommen“).
  `AREAS` behält alle sechs für Daten, Sync, Ziele (Ziele für Freude bleiben), Fragen, Impulskarten (alle Freude-Karten bleiben),
  Ereignis-Bereiche, Tagebuch-Bereichsseite.
- **Erwartete Freude** (`joySeries`): beginnt bei 50 %, ändert sich mit jedem Rad um die durchschnittliche Veränderung der fünf
  Bereiche, +5 wenn alle fünf wachsen, 0–100. **Gefühlte Freude**: auf der Bereiche-Seite tippt man eine von fünf Sonnen an
  (`JOY_SUNS` 20…100, `areasJoyHtml`, `areasJoy`), gespeichert wie bisher in `state.bewertungen.freude` mit der Zeit des Rads
  (`joyFeltAt`, 60 s Fenster). Alte Freude-Werte zählen als gefühlte Freude. Keine Pflicht: ohne Antippen zeigt die Sonne die erwartete.
- **Sonne in der Mitte** des Startseiten-Rads (`joySunSvg`): Größe und Schein nach der Freude (gefühlt, sonst erwartet), Wert
  darunter, Antippen erklärt beides (`joyInfo`).
- **Karte unter dem Rad** (`#joy-deep-wrap`, `joyDeepHtml`): gefühlt ≥ 15 Punkte (`JOY_GAP`) unter erwartet → „Dein Rad wächst –
  deine Freude noch nicht“ mit drei Fragen, „Ins Tagebuch“ (`joyDeepToDiary`) und „Freude-Impuls“ (`joyImpulse`). Wächst sie mit
  (Rad oder gefühlte Freude seit dem letzten Rad gewachsen) → kleiner Feier-Satz (`joyGrowV`, Wunsch des Nutzers); deutlich voraus → `joyAheadV`.
- Vergleich: Zeile „Freude: a % → b %“. Die Frage `joyAsk` entfällt. Freude-Trophäe (`joy10/20/30`) zählt weiter die gefühlte Freude.
- Leisten-Symbole wieder mit fünf Ecken: A Mystery World die alten Goldbilder (aus 1.77), A Gentleman's Study/A Morning Retreat neue
  Linien-SVGs. Vorschlagsseite (nicht im Commit): `vorschlag/freude.html`.

## Seit 1.84.4: Knöpfe überall gleich groß, Wunsch im Vergleich
- **Alle Regler-Knöpfe sind auf dem Bildschirm 26 px groß** (`KNOB_PX`), in allen Designs und auf allen Seiten (Wunsch des Nutzers,
  gilt immer): Regler (`input[type=range]`, `box-sizing:border-box`), Box-Breathing-Punkt (`#breath-dot`) und die Wunsch-Ecken in
  jedem Lebensrad (`wishKnob`, auch im kleinen Rad auf „Bereiche“). Knöpfe in Zeichnungen tragen die Klasse `ew-knob`; `knobFix()`
  rechnet 26 px in die Einheiten der jeweiligen Zeichnung um (MutationObserver + ResizeObserver, `breathOpen` ruft es auch auf).
  Der Ring-Knopf von A Gentleman's Study/A Morning Retreat: `r = 0,45·s`, Rand `s/10` (außen genau s).
- **Aussehen der Knöpfe in A Gentleman's Study und A Morning Retreat ist noch offen:** Vergleichsseite `knopf-vergleich.html` (nicht
  im Commit) zeigt A heute / B ohne hellen Rand / C runde Scheibe der Medaille (`img/rl/knob-medal.webp`, aus `rl/medal-cognac`
  ausgeschnitten; beides wieder entfernt). Box Breathing zeigt dort bisher noch den goldenen Faltpapier-Knopf von A Mystery World.
- **Seit 1.84.5 (Entscheidung des Nutzers):** Knopf „B ohne Rand“ überall und 30 % kleiner: `KNOB_PX` = 18. Ein Bild je Design
  (`KNOB_IMG`): A Gentleman's Study `img/rl/knob.webp`, A Morning Retreat `img/rt/knob.webp` (Bronze- bzw. Sand-Verlauf ohne Rand,
  mit Pillow gerechnet), A Mystery World weiter `img/knob-gold.webp`. Gleiches Bild für Regler, Box-Breathing-Punkt (`#knobPat` wird in
  `breathOpen` gesetzt) und Wunsch-Ecken. Ausnahme: der Box-Breathing-Punkt ist 20 % größer (`data-scale="1.2"`). Die Varianten
  A (mit Rand) und C (Medaille) sind verworfen.
- **Lebensräder vergleichen:** der Wunsch des neuesten Rads als gepunktete Linie in `KNOB_GOLD` (Schnappschüsse tragen jetzt
  `wishes`), in der Legende „Wunsch“ mit gepunktetem Strich (`.compare-swatch-wish`, Text `cmpWish`).
- **Idee Schneiderpuppe (nur A Gentleman's Study):** alte Herren-Schneiderpuppe im Reitfrack rechts neben dem Regal, später die
  Medaillen als Orden auf der Brust; Damen-Fassung später im Kleid mit Broschen und Gemme. Prompts: „Offene Prompts …“ Teil F.
  Erst einbauen, wenn die Bilder da sind.

## Sechster Bereich „Freude“ (seit 1.77.0)
- `AREAS` hat jetzt sechs Einträge, `freude` als letzter (Symbol `img/icons/ico-freude.webp`, gefaltete Goldsonne). Das Rad ist
  allgemein für N Bereiche gebaut (`axisAngle`, `wheelGeoFor` misst die Ecken, Beschriftung nach Richtung). Texte, Fragen,
  Impulse, Kurzbeschreibung je Bereich in de/en; 8 Impulskarten fre1–fre8 (Bild vorerst `stickers/sun`, echte Bilder folgen). Alte Daten: fehlende Listen werden beim Laden ergänzt; alte Räder ohne
  Freude bleiben in Verlauf/Vergleich (Freude dort neutral 50 %). Bisherige Nutzer werden einmal gefragt (`joyAsk`,
  Merker `ewolfe_joy_asked`). Trophäe „alle Bereiche besser“ zählt nur Bereiche mit Werten (mind. fünf).

## Umbau 1.76.0: Lebensrad entsteht in „Bereiche“, Ist & Wunsch, Ziele als Tagebuchseiten
- Seite **Bereiche** (`renderAreasPage`): kleines Live-Rad oben (`areasWheelSvg`), je Bereich aufklappbar (`areasToggle`):
  Text, „Fragen zum Nachdenken“ (`areaQuestions` im I18N), zwei Regler „So ist es jetzt“ (lila) und „So wünsche ich es mir“
  (gold), Entwurf in `areasDraft`; „Lebensrad speichern“ (`areasSave`) legt ein neues Rad an (alte bleiben, Vergleichen bleibt).
  Erstnutzer: „Mein erstes Lebensrad speichern“ + „Backup wiederherstellen“. Der Knopf „Neues Lebensrad erstellen“ ist weg;
  `openEvalModal()` öffnet jetzt die Bereiche-Seite (das alte Fenster `#eval-modal` wird nicht mehr benutzt).
- Wunsch: Feld `wish` je Eintrag in `state.bewertungen[a]` (`addBewertung(a, v, ts, wish)`, `currentWish`, `hasWishes`).
  Wer schon Räder ohne Wunsch hat, wird einmal gefragt (`maybeAskWishes`, Merker `ewolfe_wish_asked`).
- Lebensrad (Startseite) ~15 % größer (`wheelGeoFor(…, big)`: Seitenbeschriftungen über dem Punkt), Wunsch als goldene Linie mit
  Punkten, Fläche zwischen Ist und Wunsch mit Verlauf: größte Lücke Violett #A83DCF, kleinste Gold #ECA817 (`wheelGapSvg`).
- Ziele-Seite im Tagebuch-Look: cremeweißes Papier, dunkle Schrift, goldbraune Überschriften in Marcellus, feine Linien
  (CSS-Block „Ziele as diary pages“). Späterer Schritt: Ziele direkt ins Tagebuch.

## Wachsender Glanz, Tiere, Tagebuch löschen (seit 1.68.0 / 1.69.0)
- Stufen nach aktiven Tagen (Tage mit Übung, Stimmung, Lebensrad, Tagebuchseite, Dankbarkeit, seit 1.73.3 auch Ziel angelegt/
  erreicht und Ereignis; bloßes Öffnen der App zählt bewusst nicht; unter dem Regal steht „Aktive Tage: n · noch m bis zur nächsten
  Glanz-Stufe“ (`levelProgressText()`); `appActiveDays()`, `LEVEL_DAYS`
  = 0/7/30/100), dazu seit 1.69.0 zwei Zeit-Stufen (`LEVEL_MONTHS`): 5 nach einem halben Jahr, 6 nach einem Jahr ab dem
  ersten aktiven Tag (`appFirstActive`), nur wenn Stufe 4 erreicht ist. Klassen `html.lvl-1…6`, ab 4 zusätzlich `lvl-gold`.
  1: tonale Rahmen/Knöpfe, Lavendel, staubiges Regal nur am allerersten Tag (ab 2 aktiven Tagen sauber, seit 1.74.3); 2: goldene Überschriften/Leiste, sauberes Regal; 3: goldene Knöpfe,
  tonaler Rahmen mit dünner goldener Innenlinie (`img/frame-*-mid.png`), Efeu-Regal; 4: ganzer Goldrahmen + Schimmer;
  5: funkelnde Sterne in den Rahmenecken (`#lvl-fx`, `.lvl-star`); 6: mehr Sterne an den Rändern. Nichts wird je
  weggenommen; neue Stufe einmal angesagt (`levelUp`, Merker `ewolfe_level_seen`).
- Regal (seit 1.69.0): nur noch ein Regal. Trophäen stehen enger und werden notfalls etwas kleiner (bis 66 %), bis sie in
  die Fächer passen; der Rest steht oben auf dem Regal (`.shelf-roof`, Dachhöhe `roof` je Bild in `SHELVES`). Seit 1.73.7 sind die Fächer (`x` in `SHELVES`) genau an den Innenwänden der Bilder ausgemessen; Bücher stehen von
  Wand zu Wand (`.shelf-comp-books`), die Breite je Fach rechnet `rowCap()`.
- Tiere am Regal (`.shelf-animal`): Hund ab 15 aktiven Tagen (seit 1.73.9), Katze oben links ab Stufe 4 (`img/stickers/cat.webp`, fehlt
  noch – solange die Datei fehlt, bleibt sie einfach weg), Fuchs ab Stufe 6 links auf dem Boden, so groß wie der Hund.
  Der Hase kommt nur zu Ostern (Palmsonntag bis eine Woche nach Ostern, `isEasterTime()`/`easterSunday()`) und sitzt vor
  dem Regal, daneben Ostereier (`img/stickers/eggs.webp`).
- Kirchenjahr (seit 1.70.0): Fabergé-Ei als Trophäe für eine Übung in der Osterzeit, jedes Jahr ein neues (`easter<Jahr>`,
  ohne Glasglocke): 1. Jahr rosa klein, 2. blau größer, 3. mint am größten, danach große Eier reihum (`FAB`). Nikolaus (Bischof, `img/stickers/nikolaus.webp`) steht am
  5./6. Dezember links neben dem Regal, davor der Stiefel (`isNikolausTime()`); Trophäen für eine Übung am 6. Dezember:
  im ersten Jahr ein kleiner Nikolaus (`nikolaus`), im zweiten der Stiefel (`nikolaus2`, `img/trophy-boot.webp`). Trophäen dürfen seit 1.70.0 auch im Bücherfach neben den Büchern stehen (`pack()`).
- Tagebuch-Linien (seit 1.75.1): Linien, Karos und Punkte im gleichen 28-px-Raster (`--tbk`); je Linie eine Zeile, Text
  sitzt etwas hoch (Druckschrift padding-top 24, Handschrift 20,5 px Schrift, padding-top 19,5), berührt keine Linie.
- Advent (seit 1.75.1): Bibelverse nur an den Adventssonntagen (`advSun1…4`, nicht am 6.12.) und an Heiligabend, sonst Impulse.
- Feiertagskarten (seit 1.71.0, `HOLIDAY_CARDS`, `holidayKey()`, `holidayCard()`): an Feiertagen und im Advent (1.–24.12.)
  kommt zuerst die Feiertagskarte (Tageskarte und erstes Ziehen, `impulseDraw`), Id `'h-' + Schlüssel`. Nur positive
  Bibelverse (Luther 1912 / King James) oder eigene Impulse. Bild: Adventskranz mit passender Kerzenzahl (`advent-1…4`),
  sonst Sticker; fehlt ein Bild, nimmt die Karte den Stern. Feiertage: Advent, Weihnachten 25./26.12., Neujahr,
  Dreikönig, Palmsonntag bis Ostermontag, Himmelfahrt, Pfingsten, Erntedank (1. Oktobersonntag), Martinstag.
- Advent/Weihnachten am Regal: Kranz oben rechts (`adventCandles()`, Bilder `img/advent-1…4.webp`), 24.12.–6.1.
  Weihnachtsbaum links (`img/stickers/tree.webp`) und Schnee (`.shelf-snow`, `isChristmasTime()`). Trophäen für eine Übung
  am 24.–26.12.: 1. Jahr Stern (`xmas`, `img/trophy-star.webp`), 2. Jahr Krippe (`xmas2`, `img/trophy-crib.webp`).
- Schrift Marcellus (seit 1.73.0) auch für Unterüberschriften (h3/h4, Kartentitel, Einstellungs-Köpfe …) und Countdowns
  (Atemzahl, Phase, Stille-Uhr, Player-Zeit), seit 1.73.1 auch Knöpfe; Marcellus hat nur eine Stärke, daher nie fett.
- Querformat-Titelblatt (seit 1.74.0): Titel und Jahr genau mittig im goldenen Band (72,5–87,5 % der Höhe, bei allen
  fünf Covern gleich). Mitteilungspunkt am Konto-Symbol: Lila neben goldener Figur, Gold auf Stufe 1 (lila Figur).
- Untere Leiste seit 1.74.3 etwa 20 % niedriger (Symbole 24 px, `--nav-h`). Seit 1.75.0 Reihenfolge Bereiche · Ziele ·
  Lebensrad (Mitte, etwas größeres Symbol, nicht höher) · Tagebuch · Achtsamkeit (`NAV_ORDER`); Beschriftung überall gleich
  hoch, inaktiv `--ew-text-dim`, aktiv `--gold-text`, kein reines Weiß. Wischen zwischen Seiten ausgeschaltet (`SWIPE_ON`).
- Seit 1.75.0: Regler-Knopf und Box-Breathing-Punkt aus goldenem Faltpapier (`img/knob-gold.svg`); Stille Meditation ohne
  Musik, nur Gong (kein Lautsprecher-Knopf); Atemgeräusche 5 % lauter (`BREATH_VOL`, Box und 4-7-8); 5-4-3-2-1: Zahlen groß
  in Marcellus creme ohne Kugel, am Ende ein großer Haken; Atemzahl in Gold.
- Regal seit 1.75.0: Bücher eng ab der linken Wand, das Plus mit kleinem Abstand und nie auf der Seitenwand; Trophäen zuerst
  in die unteren Fächer, ins oberste Fach höchstens 3 (nur wenn unten zu voll); rutscht das Plus ins 2. Fach, füllen
  Trophäen den Rest davon. Abstände als `margin` an den Kindern (cqh misst das Fach), nicht am Fach selbst.
- Schalter „Tiere & Feiertagsschmuck“ in den Einstellungen (seit 1.72.0, `decorOn()`/`setDecor()`, `state.settings.decor`,
  je Gerät): blendet Tiere, Osterhase, Nikolaus, Kranz, Baum und Schnee aus; Trophäen und Feiertagskarten bleiben.
- Rote Kugel (`orb-pink`, Gruppe `loyal`): wächst wie die anderen Kugeln, 60/150/250 aktive Tage. Kugeln seit 1.69.0 unten rund ausgeschnitten.
- Tagebuch löschen (seit 1.69.0): Papierkorb oben links auf dem Titelblatt jedes Buchs (seit 1.73.6, `.tb-trash-btn`) und
  unten in den Tagebuch-Einstellungen „Tagebuch löschen“ (`tbDeleteBook`, mit Rückfrage).
  Grabstein `'j:' + Schlüssel` in `state.geloescht` plus `'s:'` für jede Seite; `delApply` entfernt das Buch, ein neues
  Buch mit gleichem Schlüssel hebt den Buch-Grabstein auf (`tbEnsureYear`), die alten Seiten bleiben gelöscht.
  Seiten löschen fragt schon immer nach (`tbDeletePage`).

## Offene Wünsche
- Eigenen SMTP-Dienst in Supabase eintragen, damit Passwort-Mails alle Nutzer erreichen
- Offline-Modus (Service Worker) und dauerhaften Speicher anfordern
- Eventuell eigene Domain statt der GitHub-Adresse
- Später: Community, Onboarding, Kalender-Export, Teilen, Admin-Bereich, KI-Funktionen, Abo
- **Altersempfehlung**: ab 16 (DSGVO: eigene Einwilligung ab 16), 12–15 mit Einverständnis der Eltern. Inhalte an sich
  kindgerecht (App-Store-Einstufung eher 4+/9+). Datenschutzerklärung vor öffentlichem Start prüfen lassen.
- **Kinder- und Jugendmodus** (Wunsch des Nutzers: finanzielle Bildung vom ersten Taschengeld an):
  - Gleiche fünf Bereiche, altersgerecht erklärt; später evtl. Bereiche wie Schule, Freunde, Familie, Gesundheit, Glaube.
  - Finanzen nach Alter: 6–9 „Mein Taschengeld“ (Sparschwein-Ziel mit Bild, füllt sich je gespartem Euro; drei Gläser
    Sparen/Ausgeben/Teilen); 10–13 Taschengeld-Tagebuch, Wunsch vs. Bedürfnis, „eine Woche warten vor dem Kauf“,
    Sparziele mit Datum; 14–17 erstes Konto, Nebenjob, Budget, Zinseszins einfach, Handyvertrag, Werbung durchschauen.
  - Kinder-Impulskarten (z. B. „Wer teilt, hat doppelte Freude“, „Jeder große Wunsch beginnt mit dem ersten gesparten
    Euro“), Trophäen (z. B. goldenes Sparschwein bei erreichtem Sparziel), Teilen mit Vers „Geben ist seliger denn
    nehmen“ (Apg 20,35).
  - Unter 16: ein Elternteil meldet sich an und legt Kinderprofile an; Eltern können Taschengeld mit einem Tipp eintragen.
  - Bibelverse in der App immer nur solche, die zu positivem Denken passen (Luther 1912 / King James).
- **2.36.0 (15.12.2026) Stille Meditation, Mac, geteilte Karte** (Wünsche der Nutzerin).
    - **Stille Meditation: eigene Dauer** statt fester Zeiten (3/5/7/10/15/20): „−  [Minuten]  +“ (`timerSetMin`, `timerAdj`, `timerMinInput`), 1–180 Min.,
      das Gerät merkt sich die Zahl (`ewolfe_timer_min`). `TIMER_CHOICES` ist weg.
    - **Sperrbildschirm** (`timerMedia`, Media Session): Titel „Stille Meditation“, darunter „noch 6:42“, Fortschrittsbalken (`setPositionState`),
      Pause/Weiter/Stopp dort steuern die Meditation; nach dem Ende wieder leer. Grundlage ist der stille Ton, der ohnehin läuft (`hp.unlock`).
      Ob iOS Balken und Restzeit zeigt, auf dem iPhone noch prüfen (im Test nachgebaut).
    - **Impulskarte am Mac:** Zwei-Finger-Wischen auf dem Trackpad (wheel deltaX, eine Karte je Wischer, 700 ms Sperre), Pfeiltasten ← →,
      Pfeile ‹ › unter der Karte nur bei Maus/Trackpad (`.imp-nav-btn`, `@media (hover:hover) and (pointer:fine)`), Bilder nicht mehr ziehbar.
    - **Raum am Mac:** kein Einrasten (`scroll-snap-type:none` bei Maus/Trackpad), Mausrad hoch/runter schiebt den Raum zur Seite (am Ende scrollt die Seite weiter),
      Raum mit der Maus ziehen (`libDrag`; ein Ziehen öffnet kein Buch/keine Trophäe).
    - **Geteilte Impulskarte ohne weißen Rand:** die Rahmen sind teils durchsichtig (Mystery neben der goldenen Spitze und in den Ecken, Lady runde Ecken);
      `impulseShare` legt die Karte auf eine volle Fläche (Mystery `#24224f`, sonst `CARD_PAPER`). Die Karte im Tagebuch bleibt wie bisher.
    - Tests `eWolfe-Skripte/t2360.py` (Chromium + WebKit, alles ok) und `t2360-karte-teilen.py` (alle drei Designs, 0 durchsichtige Pixel).
- **2.36.1 (15.12.2026) Testzeit 7 Tage, alte Konten frei** (Entscheidung der Nutzerin, Migration `billing` weiter NICHT eingespielt).
    - `20261214_billing.sql`: `trial_days` Standard 7 (später 14 per `update billing_config set trial_days = 14`); alle Konten mit `created_at` vor 14.12.2026 00:00 (Berlin)
      kommen beim Einspielen in `billing_free` („Konto vor dem 14.12.2026 – bleibt frei“; am 15.12. 14 Konten, keins danach). Probe in einer zurückgenommenen Transaktion: frei=14, Testtage 7, alle 14 mit Zugang.
    - App: Bedingungen der Mitgliedschaft nennen die Testtage vom Server (`{trialDays}` in `BILLING_TERMS`, ersetzt in `legalOpen`, ohne Server 7). Test `eWolfe-Skripte/t2361.py` (Chromium + WebKit ok).
    - Sperrbildschirm: der Balken blieb auf dem iPhone stehen (Bildschirmfoto der Nutzerin, „0:01“ bei „noch 4:35“) – `timerMedia` meldet die Position jetzt jede Sekunde neu (`t2360.py` prüft es).
- **2.36.2 (15.12.2026) Freizugang mit Notiz und Enddatum** (Wunsch der Nutzerin: Testerinnen, Mitarbeitende; Migration `billing` weiter NICHT eingespielt).
    - DB: `billing_free.free_until` (null = dauerhaft), `ew_free_ok()` (zählt nur bis zum Ende), `admin_billing_free(p_email, p_on, p_note, p_until date)` = frei einschließlich dieses Tages (Berlin),
      `admin_billing_list()` liefert `free_until`, `billing_status` liefert `free_until`. Alte Signaturen werden vorher gelöscht. Funktion `billing`: Testzeit bei Stripe reicht auch bis `free_until` (früh Mitglied werden kostet nichts doppelt).
    - App (Einstellungen → Mitgliedschaft, nur Betreiberinnen): Felder E-Mail, Notiz, „Frei bis“ (leer = dauerhaft); Liste „Notiz · dauerhaft / bis … / abgelaufen am …“; Datum in der Vergangenheit wird abgelehnt.
      Person mit Enddatum sieht „Freizugang bis zum …“ und kann schon Mitglied werden; nach dem Ende gilt die normale Regel.
    - Tests: `Mitgliedschaft/t2362-freizugang-bis.py` (Chromium + WebKit ok), `t2340` und `t2341` weiter ok (Nachbau um Notiz/Enddatum erweitert, Sicherung `.bak-2026-12-15`). SQL-Probe in zurückgenommener Transaktion: bis +10 Tage = Zugang, abgelaufen = kein Zugang, ohne Datum = Zugang.
