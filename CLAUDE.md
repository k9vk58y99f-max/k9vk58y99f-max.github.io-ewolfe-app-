# eWolfe – Projektübergabe für Claude Code

> **Versionsgeschichte und alle Einzelheiten (Bilder, Designs, Maße, Funktionsnamen je Version) stehen in `VERSIONEN.md`.** Dort nachlesen (grep), bevor du etwas an einer Funktion änderst. Neue Versionseinträge kommen nach `VERSIONEN.md` (Abschnitt „Seit 1.92.1“, unten anhängen), hier nur die Übergabe aktuell halten.

## Was das ist
eWolfe ist eine persönliche Lebensentwicklungs-App (Deutsch, mit Englisch umschaltbar):
Lebensrad mit sechs Bereichen (Gesundheit, Beziehungen, Finanzen, Berufung, Spiritualität/„sinn", Freude),
Ziele (mit Grund, Maßnahmen, Status aktiv/erreicht), Ereignisse, Tagebuch (Seiten mit Text,
Zeichnungen, Fotos), Achtsamkeit (Meditationen, Links, Audio/Video), Backup als JSON,
Cloud-Sync über Supabase.

Der Nutzer ist kein Entwickler. Erkläre Schritte einfach und auf Deutsch.
eWolfe ist **kein Ein-Personen-Projekt**: Die Nutzerin hatte beim Bau große Hilfe (Betreiber: eWolfe GbR). Nie als Werk einer einzelnen
Person beschreiben (auch nicht im Ältestenrat, in Analysen oder Präsentationen); wer zum Team gehört, nicht raten.

## Übergabe – Stand 15.12.2026 (Version 2.36.0 gebaut, noch nicht committet; 2.35.0 committet, noch nicht gepusht; Supabase-Migrationen `coach_license` und `coach_tasks` live, `billing` vorbereitet, NICHT eingespielt) – zuerst lesen
- **2.36.0 (15.12.2026):** stille Meditation mit eigener Dauer und Restzeit auf dem Sperrbildschirm, Impulskarte und Raum am Mac (Trackpad, Mausrad, Pfeile), geteilte Karte ohne weißen Rand. Auf dem iPhone noch prüfen: Sperrbildschirm.
- **Stand 14.12.2026, 16:20 – zuerst lesen:** Handoff-Eintrag „14.12.2026, 16:20 Uhr“ in `…/HandOff/Handoff-Lebensrad-App_001.md`. 2.35.0 committet: „Worauf das Rad beruht“, Persönlichkeitstest erst nach 18 Monaten wiederholbar, Vergleichen ausgeblendet, Test-Coaches 20 % Rabatt.
- **2.34.3 (14.12.2026):** Hinweis für zahlende Mitglieder beim Verbinden mit einem Coach (läuft weiter bis zur Kündigung).
- **2.34.2 (14.12.2026):** einmal Gründungsmitglied, immer: Gründerpreis und Gast-Gutschein (29 €) kommen nach einer Pause (z. B. Coaching) wieder.
- **2.34.1 (14.12.2026):** ehemalige Coachees 14 Tage Übergang (Grundregel: Coachees kostenlos über den Coach, sonst zahlt man). Coach-Test-Codes `CA75H-URPV`/`CV74V-TZCJ` (10 Plätze, 1 Monat + 14 Tage), Anleitungen `Ausgang/Coach-Test – Anleitungen (14.12.2026)/`.
- **2.34.0 (14.12.2026) Mitgliedschaft mit Stripe vorbereitet:** Sperre in der Datenbank (Schalter `billing_config.enforce`, aus), Funktion `billing`, App-Teile; Coaches + verbundene Coachees kostenlos. Erst nach Stripe-Vertrag, Rechtstexten und Ja der Nutzerin einspielen – Ablauf in `Ausgang/Bezahlung mit Stripe (14.12.2026)/`. Einzelheiten in `VERSIONEN.md`.
- **2.30.0 (13.12.2026):** Ältestenrat „App einfacher machen“ (`Ausgang/App-Analyse vereinfachen (12.12.2026)/`), alle sechs Punkte erledigt (2.30.0–2.33.0; Punkt 5 galt schon seit 2.23.0, nur Sync-Hinweis wartet jetzt): ein Löschknopf fürs Tagebuch, neues Lebensrad nur über den Knopf unter dem Rad (altes `eval-modal` weg), Ziele/Ereignisse nur auf der Ziele-Seite bearbeiten (Bereichsfenster zeigt nur an, neues Ereignis-Fenster). neues Tagebuch mit einer Frage geführt/leer (Notizbuch/Format in den Einstellungen, solange leer; Wunsch der Nutzerin 2.32.1). Punkt 6 (2.33.0): Raum/Schlicht nur unter dem Regal, Lebensfreude „noch offen“. **Als Nächstes laut Rat:** vorher 3 Personen × 5 Aufgaben auf dem iPad testen. Adventstischchen 30 % kleiner, weiter links (2.29.1/2.29.2).
- **2.29.0 (12.12.2026):** Adventskranz auf einem Tischchen links neben dem Regal (1. Advent bis 20.12., dann der Baum), Tisch + Kranz in einem Bild (`img/rl2|mw2/advent-table-1…4`), Lady und Gentleman gleich. Einzelheiten in `VERSIONEN.md`.
- **Neu (7.–12.12.2026):** Coach-Bereich groß mit gegliederten Themen (2.26.x); **Aufgaben vom Coach** (2.27.0–2.28.1): Coach gibt Aufgaben mit,
  Coachee legt sie in Habit Tracker/Tagebuch/Notizbuch, sie bleiben nach dem Coaching; Schlüssel der Coachee automatisch (`coach_links.client_pub/priv`);
  „Gespräch speichern“ schickt nichts, eigener Knopf „Aufgaben senden“; frühere Gespräche ergänzbar. Coachee sieht nie die Notizen des Coaches.
  Anleitungen für Coaches/Coachees in `Ausgang/Coach-Test – Anleitungen (09.12.2026)/`, Bauskript `eWolfe-Skripte/Anleitungen-Coach/build.py`.
  **Offen:** Test mit zwei Konten auf dem iPad, Kontakt-Mail für die Anleitungen, App-Analyse „vereinfachen/weglassen“. Einzelheiten: Handoff-Eintrag vom 12.12.2026.
- **Neu (30.11.–7.12.2026):** 2.24.0 Karte des Tages, **2.25.0 Offline-Modus** (`sw.js`); Business Case intern/extern, Lebensrad-Fragebogen (Entwurf),
  Discord-Post, Ausgang wie bei Habivale (offene Themenordner oben, Erledigtes in `Ausgang/veraltet/`). Einzelheiten: Handoff-Eintrag vom 07.12.2026.
  **Tests:** alle Playwright-Kontexte mit `service_workers='block'` (sonst fängt WebKit Supabase unter dem Service Worker nicht mehr ab).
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

## Aufbau (Kurzfassung)
- **Alles steckt in einer Datei: `index.html`** (HTML, CSS und JavaScript, keine Build-Schritte,
  keine externen Bibliotheken). **Schriften seit 1.92.0 lokal** in `fonts/` (`fonts/fonts.css` + woff2, nur Latein/Latein erweitert:
  Inter, Marcellus, Noto Serif Display schmal, Caveat, Cormorant Garamond, Jost) – keine Verbindung mehr zu Google (Datenschutz). Neue Schrift: woff2 von
  Google laden, `@font-face` in `fonts/fonts.css` ergänzen, nie wieder fonts.googleapis.com einbinden. Zusatzdateien: Audios im Ordner `audio/` und die Bilder der
  Achtsamkeits-Übungen im Ordner `img/` (seit 1.52.0, siehe unten).
- Symbole: eigene Linien-Icons statt Emojis über `ico(name)` / `UI_ICONS` (Tagebuch, Löschen …).
- Fenster (`.modal-backdrop` ohne `.page-modal`) liegen immer über den Seiten (z-index 110 statt 100).
- Hauptfarbe (seit 1.33.0): Mintgrün `#58d48f` (rgba 88,212,143) statt des früheren Türkis `#33e6c4`.
  Die CSS-Variable heißt weiterhin `--ew-turquoise`.
- Veröffentlicht über **GitHub Pages** aus diesem Repository (Branch `main`, Ordner `/`):
  https://k9vk58y99f-max.github.io/k9vk58y99f-max.github.io-ewolfe-app-/
- Ein Commit + Push auf `main` ist die Veröffentlichung; nach 1–2 Minuten ist es live.
- Bei jeder Änderung `APP_VERSION` erhöhen (aktuell `2.36.0`) und `APP_BUILD` anpassen.
  Die Version steht unten in der App.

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
