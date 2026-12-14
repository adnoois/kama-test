# Lastenheft Steinmetz-Planner Kama

Stand: 14.12.2026 · Dennis

Kama bekommt eine Web-App für Lager, Kostenschätzungen, Angebote, Projekte, Termine, Zeiten und Rechnungen. Partner wie Küchenstudios arbeiten direkt darin. Angenommen sind Standort Österreich, Euro und deutsche Oberfläche. Werte mit „Vorschlag“ bestätigt Kama vor dem Bau.

## Gesamtablauf

**Verbindlich wird ein Angebot erst mit der Freigabe**

```mermaid
flowchart TD
    A["Kostenschätzung<br/>Partner oder Kama"] --> B["Aufmaß<br/>vor der Freigabe"]
    B --> C["Freigabe mit Stempel<br/>angebotsbefugte Person"]
    C -. "zurück zur Überarbeitung" .-> A
    C --> D["Annahme<br/>durch Kunde oder Partner"]
    D --> E["Anzahlung, Material<br/>reservieren oder bestellen"]
    E --> F["Fertigung<br/>Platten teilen, Reste"]
    F --> G["Montage und Abnahme<br/>Fotos und Unterschrift"]
    G --> H["Schlussrechnung<br/>abzüglich Anzahlungen"]
    H --> I["Gewährleistung<br/>Reklamationen, Fristen"]
```

Maße ändern sich nach der Freigabe nur über einen Nachtrag, der wieder freigegeben wird.

## Gruppen und Rechte

| Bereich | Geschäftsführung | Mitarbeiter | Montage | Partner |
| --- | --- | --- | --- | --- |
| Konten und Einstellungen | alles | eigenes Profil | eigenes Profil | eigenes Profil |
| EK und Marge | ja | nein | nein | nie |
| Lager | alles | ansehen | nein | nur Materialstatus |
| Schätzungen und Angebote | alle | alle bearbeiten | nein | eigene Firma |
| Projekte und Pläne | alle | alle | zugewiesene | eigene Firma |
| Interne Fotos und Notizen | ja | ja | zugewiesene | nein |
| Kalender | alles | alles | eigene Termine | eigene Projekte ansehen |
| Zeiterfassung | alle, mit Korrektur | eigene | eigene | nein |
| Rechnungen | alles | nein | nein | an die eigene Firma |

Zwei Zusatzrechte gelten nur für Kama-Personen und werden je Konto vergeben:

- **Angebotsbefugt:** Angebote freigeben und stempeln
- **Inventarbefugt:** ein- und ausbuchen, Platten teilen

Eine Person kann mehreren Gruppen angehören. Ein Partner ist eine Firma mit einem oder mehreren Benutzern, die nur die Daten ihrer Firma sehen. Nur die Geschäftsführung legt Partner an; eine Selbstregistrierung gibt es nicht. Endkunden brauchen kein Konto und nutzen einen Link. Jedes Recht prüft der Server, nicht nur die Oberfläche.

## Lager und Material

**Material** hat Name, Art, Oberfläche, Stärke, Lieferant, Foto, Mindestbestand und Preise. **Jede Platte und jedes Reststück** wird einzeln geführt: Nummer, Material, Länge, Breite, Charge, Lagerplatz, EK, Foto und Schäden. L-Formen werden als zwei Rechtecke erfasst (Vorschlag).

**Bestandsübersicht:** je Material Anzahl der Platten und m², getrennt nach frei, vorgemerkt, reserviert und bestellt.

| Plattenstatus | Bedeutung |
| --- | --- |
| Bestellt | noch nicht geliefert |
| Frei | verwendbar |
| Vorgemerkt | für eine Schätzung, bis zum Ablaufdatum (Vorschlag: 14 Tage) |
| Reserviert | für ein angenommenes Angebot |
| Gesperrt | beschädigt oder in Klärung |
| Verbraucht | verarbeitet, verkauft oder entsorgt |

Eine Platte kann nur einmal vorgemerkt oder reserviert sein. Kama kann Vormerkungen verlängern.

### Buchungen und Inventur

- Ein- und ausbuchen nur mit Recht „Inventarbefugt“, auch per QR-Scan
- Jede Buchung speichert Person, Zeitpunkt, Grund und Projekt
- Buchungen werden nie gelöscht, sondern durch eine Gegenbuchung korrigiert
- Inventur: Platten scannen, fehlende und unerwartete Stücke als Liste

### Platte teilen

1. Verbrauchte Teile und Reststücke mit Maßen erfassen
2. Jedes Reststück erhält eine eigene Nummer und einen neuen QR-Code
3. Charge, Oberfläche und Stärke werden übernommen
4. Der EK wird nach Fläche verteilt; Verschnitt und Bruch gehen auf das Projekt
5. Die Ursprungsplatte gilt als verbraucht, ihre Herkunft bleibt nachvollziehbar

### Bestellungen

Für lieferbares Material entsteht aus dem angenommenen Angebot eine Bestellung an den Lieferanten: offen, bestellt, geliefert, eingebucht. Der erwartete Liefertermin erscheint im Projekt und im Kalender.

### Anzeige für Partner

Die Geschäftsführung wählt den Status je Material, Stärke und Oberfläche. Das System warnt, wenn „Verfügbar“ gewählt ist, aber keine freie Platte existiert.

| Status | Bedeutung | Für Partner sichtbar |
| --- | --- | --- |
| Verfügbar | liegt im Lager | ja |
| Lieferbar | kann bestellt werden | ja |
| Nicht verfügbar | derzeit nicht anbietbar | nein |

## Preise und Kalkulation

| Position | Menge | Preisbasis |
| --- | --- | --- |
| Material | Teilfläche m² × (1 + Verschnitt), wahlweise ganze Platte | € je m² oder Platte |
| Kanten | lfm | je Kantenart |
| Ausschnitte, Fräsungen, Bohrungen | Stück oder lfm | je Art |
| Arbeit | Stunden; 1 Personentag = 8 Stunden (Vorschlag) | Stundensatz |
| Aufmaß, Montage, Anfahrt | Stunden, km oder pauschal | Satz |
| Fremdleistung, freie Position | frei | Betrag |

Kama pflegt den **Leistungskatalog** selbst, mit EK und VK je Leistung, bei Bedarf je Material und Stärke. Beispiele: Fase, Halbrundstab, Gehrung, Schürze; Ausschnitt flächenbündig, Unterbau oder Auflage; Tropfrillen.

**Rechenregeln**

- Gerechnet wird netto; Rabatt vor USt; USt je Position (Voreinstellung 20 %)
- Mengen auf 2 Nachkommastellen, Beträge je Position auf Cent runden
- Marge = VK netto − EK netto; Marge in % = Marge ÷ VK netto
- Partnerpreis = VK minus Partnerrabatt; ein Einzelpreis je Partner hat Vorrang
- Warnung unter einer einstellbaren Mindestmarge
- Preise gelten ab einem Datum und werden je Angebotsversion eingefroren

**Rechenbeispiel zum Testen** (erfundene Preise, 2,40 × 0,62 m, 20 % Verschnitt)

| Position | Menge | VK netto | EK netto |
| --- | --- | --- | --- |
| Material (300 € / 120 € je m²) | 1,79 m² | 537,00 € | 214,80 € |
| Kante (40 € / 15 € je lfm) | 2,40 lfm | 96,00 € | 36,00 € |
| Ausschnitt | 1 Stück | 120,00 € | 45,00 € |
| Montage (65 € / 38 € je Stunde) | 6 Stunden | 390,00 € | 228,00 € |
| **Summe** |  | **1.143,00 €** | **523,80 €** |

Marge: 619,20 € (54,2 %). Brutto mit 20 % USt: 1.371,60 €.

## Kostenschätzung und Angebot

Jedes Angebot beginnt als **unverbindliche Kostenschätzung**. Verbindlich wird es erst durch die Freigabe einer angebotsbefugten Person.

| Status | Bedeutung | Nächster Schritt |
| --- | --- | --- |
| Entwurf | wird bearbeitet | versenden oder zur Freigabe |
| Unverbindliche Schätzung | an den Kunden gegangen | zur Freigabe |
| Zur Freigabe | Kama prüft, gesperrt | freigeben oder mit Begründung zurück |
| Freigegeben | verbindlich, gestempelt, gültig bis Datum | Annahme oder Ablehnung |
| Angenommen | Auftrag | Projekt anlegen |
| Abgelehnt, abgelaufen, storniert | beendet | als neue Version kopieren |

**Voraussetzungen für die Freigabe:** Aufmaß erfasst (oder Vermerk „Abrechnung nach Naturmaß“, rechtlich zu prüfen), Material frei oder lieferbar, Pflichtfelder vollständig. Unter der Mindestmarge darf nur die Geschäftsführung freigeben.

**Inhalt:** Nummer, Version, Kunde, Positionen, Rabatt, USt, Gültigkeitsdatum, Liefer- und Zahlungsbedingungen, Textbausteine, Plan als Anhang. Vorlagen wie „Küche Standard“ beschleunigen die Eingabe.

**Digitaler Stempel:** „Freigegeben“, Name, Datum, Uhrzeit, Nummer, Version und ein QR-Code zur Echtheitsprüfung. Nur der Server setzt ihn. Jede Änderung braucht eine neue Version oder einen Nachtrag mit neuer Freigabe. Er ist keine qualifizierte elektronische Signatur.

### Hinweis bis zur Freigabe

Automatisch auf PDF, Kundenlink, Export und CAD-Plan:

> **Unverbindliche Kostenschätzung – kein verbindliches Angebot.** Für die Richtigkeit wird keine Gewähr übernommen. Verbindlich ist erst das von Kama schriftlich freigegebene Angebot.

Gegenüber Verbrauchern gilt ein Kostenvoranschlag als verbindlich, wenn nicht ausdrücklich das Gegenteil erklärt wird ([WKO](https://www.wko.at/service/wirtschaftsrecht-gewerberecht/Kostenvoranschlag_gegenueber_Verbrauchern_-_allgemeiner_Ue.html)). Den Wortlaut prüft ein Anwalt.

### Zwei Wege für Partner

|  | Im Namen von Kama | Im eigenen Angebot |
| --- | --- | --- |
| Vertrag | Kama mit Endkunde | Partner mit Endkunde; Partner bestellt bei Kama |
| Briefkopf | Kama | Partner |
| Preis | Kama-VK | Partnerpreis plus Aufschlag des Partners |
| Freigabe und Stempel | auf dem Kundenangebot | auf dem Angebot von Kama an den Partner |
| Rechnung von Kama an | Endkunde | Partner |

Beim zweiten Weg exportiert der Partner die Positionen als PDF-Block oder CSV. Sein eigenes Dokument trägt keinen Kama-Stempel.

### Kundenlink und Annahme

- Zufälliger, nicht erratbarer Link mit Ablaufdatum, jederzeit sperrbar
- Zeigt Plan und Material, Preise nur beim Angebot im Namen von Kama; nie EK, Marge oder Partnerpreis
- Annahme nur nach Freigabe: Name, Zustimmung zu den AGB, Code per E-Mail; Zeitpunkt und Version werden gespeichert

Vor der ersten Online-Annahme durch Verbraucher das Rücktrittsrecht klären. Die Ausnahme für Waren nach Kundenspezifikation ist eng auszulegen ([WKO](https://www.wko.at/noe/e-commerce/e-commerce-recht-faq4-ruecktrittsrecht)), und Montageleistungen sind damit nicht automatisch erfasst.

## Projektportal

Aus einem angenommenen Angebot entsteht mit einem Klick ein Projekt mit Kunde, Positionen, Plänen und reserviertem Material.

- **Phasen:** Planung, Kontrollaufmaß bei Bedarf, Planfreigabe, Fertigung, Montage, Abnahme, abgeschlossen
- **Aufgaben und Nachrichten:** Verantwortliche, Fälligkeit, Verlauf
- **Pläne:** Versionen; die freigegebene Version ist markiert
- **Fotos:** vorher und nachher, direkt vom Handy
- **Aufmaß am Handy:** Maße, Fotos, Besonderheiten; schon zur Schätzung erfassbar und ins Projekt übernommen
- **Abnahme am Handy:** Protokoll mit Mängeln und Unterschrift des Kunden, als PDF
- **Sichtbarkeit je Datei und Notiz:** nur Kama (Voreinstellung), Partner oder Kunde

### Reklamationen

Anlegen können Kama, Partner und Kunde (über den Link). Erfasst werden Projekt, Beschreibung, Fotos, Verantwortliche, Frist und Verlauf. Status: offen, in Prüfung, in Arbeit, erledigt oder abgelehnt mit Begründung.

Jedes Projekt speichert das Übergabedatum und das Ende der Gewährleistung. Die Frist beträgt zwei Jahre bei beweglichen und drei Jahre bei unbeweglichen Sachen; die Einordnung hängt vom Vertrag ab ([WKO](https://www.wko.at/wirinstallateure/gewaehrleistungsfristen)). Voreinstellung: 3 Jahre (Vorschlag).

### QR-Codes

- **Inventar:** öffnet Maße, Lagerplatz, Status und Buchung
- **Projekt:** öffnet Pläne, Fotos, Reklamationen und die Zeiterfassung
- **Freigabe:** bestätigt Nummer, Version und Datum eines gestempelten Angebots, ohne Inhalte

Inventar und Projekt erfordern eine Anmeldung. Etiketten sind wasserfest und tragen die Nummer auch als Klartext.

## Kalender

- **Terminarten:** Aufmaß, Fertigung, Montage, Abnahme, Reklamation, Materiallieferung
- **Ressourcen:** Personen und Fahrzeuge; Warnung bei Doppelbelegung
- **Ansichten:** Tag, Woche, Monat; Filter nach Person, Projekt und Art
- Termine entstehen aus dem Projekt und lassen sich verschieben
- Kunden erhalten eine Bestätigung per E-Mail mit Kalenderdatei
- Kalender-Abo (nur lesen) für Handy und Outlook
- Abwesenheiten werden nur als „abwesend“ geführt, ohne Grund

## Zeiterfassung

- Start und Stopp per QR-Scan am Projekt oder von Hand
- Eintrag: Person, Projekt, Tätigkeit (Aufmaß, Fertigung, Montage, Fahrt), Beginn, Ende, Pause
- Korrekturen nur mit Begründung; die alte Fassung bleibt sichtbar
- Monatsübersicht je Person und Export als CSV
- **Nachkalkulation:** geplante gegen tatsächliche Stunden und Material je Projekt

Projektzeiten und gesetzliche Arbeitszeit sind zwei getrennte Erfassungen. Soll die App auch die Arbeitszeit führen (Kommen, Gehen, Pausen), muss sie Beginn, Ende und Ruhepausen je Person festhalten. Beschäftigte können ihre Aufzeichnungen monatlich verlangen ([USP](https://www.usp.gv.at/mitarbeiter/arbeitszeit/arbeitszeitaufzeichnungen.html)). Vor der Einführung klärt Kama die Zustimmung von Betriebsrat oder Beschäftigten und die Aufbewahrungsdauer.

## Rechnungen

Rechnungen entstehen aus dem angenommenen Angebot: Anzahlung, Teilrechnung, Schlussrechnung und Storno. Die Schlussrechnung zieht Anzahlungen samt deren Steuer ab. Ausstellen darf die Geschäftsführung (Vorschlag).

**Pflichtangaben** ([USP](https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung/formerfordernisse.html)): Name und Adresse beider Seiten, Leistung mit Menge, Leistungsdatum oder Zeitraum, Netto, Steuersatz, Steuerbetrag, Ausstellungsdatum, fortlaufende Nummer und UID von Kama. Über 10.000 € an Unternehmen kommt deren UID dazu.

**Regeln**

- Die Nummer vergibt der Server fortlaufend und ohne Doppelung
- Ausgestellte Rechnungen sind unveränderbar; Korrektur nur durch Storno
- Zahlungsziel, Zahlungseingang und Status: offen, teilweise bezahlt, bezahlt, storniert
- Mahnstufen; eine Mahnung geht erst nach Klick der Geschäftsführung hinaus
- Export als CSV und PDF für die Steuerberatung, Format vorher abstimmen
- Aufbewahrung sieben Jahre ab Ende des Kalenderjahres, in Sonderfällen länger ([USP](https://www.usp.gv.at/steuern-finanzen/steuerliche-gewinnermittlung/weitere-informationen-zur-steuerlichen-gewinnermittlung/betriebliches-rechnungswesen/aufbewahrungspflicht.html))

**Übergang der Steuerschuld:** Bei Bauleistungen an bestimmte Unternehmen wird keine USt ausgewiesen. Dann braucht die Rechnung beide UID und den Hinweis auf § 19 Abs. 1a UStG. Fest montierte Einbauten können eine Bauleistung sein, reine Lieferungen nicht ([WKO](https://www.wko.at/oe/steuern/uebergang-steuerschuld-bauleistungen-broschuere.pdf)). Für Küchenstudios entscheidet das die Steuerberatung; die App bietet die Option je Rechnung.

**Kein Bargeld:** Die App erfasst keine Bar- oder Kartenzahlungen vor Ort. Sonst ist die Registrierkassenpflicht zu prüfen, die ab 15.000 € Jahresumsatz und zugleich 7.500 € Barumsatz greift ([WKO](https://www.wko.at/service/steuern/Registrierkassen--und-Belegerteilungspflicht.html)).

## Erinnerungen

Erinnerungen erscheinen in der App und per E-Mail. Die Fristen sind Vorschläge und in den Einstellungen änderbar.

| Auslöser | Empfänger | Zeitpunkt |
| --- | --- | --- |
| Schätzung wartet auf Freigabe | Angebotsbefugte | nach 1 Werktag |
| Angebot läuft ab | Ersteller, Partner | 3 Tage vorher |
| Vormerkung läuft ab | Ersteller | 3 Tage vorher |
| Termin | Team, Kunde | 1 Tag vorher |
| Rechnung überfällig | Geschäftsführung | 1 Tag nach Fälligkeit |
| Reklamation ohne Änderung | Verantwortliche | nach 3 Tagen |
| Gewährleistung endet | Geschäftsführung | 30 Tage vorher |
| Mindestbestand unterschritten | Inventarbefugte | sofort |
| Lieferung überfällig | Inventarbefugte | 1 Tag nach Liefertermin |
| Zeiterfassung läuft noch | betroffene Person | 19 Uhr |

## CAD-Planer

Der Planer ist eine einfache 2D-Draufsicht, aus der Maße und Mengen entstehen. Er ersetzt kein Aufmaß und keine Fertigungszeichnung.

- Wände und Raum mit Maßen; Eingabe in Millimetern
- Vorlagen: Küchenzeile, L-Form, U-Form, Insel
- Möbel zum Ziehen: Unterschrank, Hochschrank, Spüle, Kochfeld, Geschirrspüler, Kühlschrank; Maße frei änderbar
- Arbeitsplatte, Rückwand und Wangen als Rechtecke und L-Formen, automatisch bemaßt
- Ausschnitte platzieren; Warnung bei zu geringem Randabstand
- Stoßfugen setzen und verschieben
- Warnung, wenn ein Teil auf keine verfügbare Platte passt (Material, Stärke, Maße, Randbeschnitt)
- Maserung je Teilstück drehen und verschieben, Vorschau über die Fuge
- Rückgängig, automatisches Speichern, Versionen im Projekt
- Mengen fließen in die Schätzung; Export als maßstäbliches PDF und DXF (Platten und Ausschnitte)

Für das Plattenfoto auf der Küche braucht jede Platte ein frontales Foto der ganzen Fläche mit bekannten Maßen.

## Was innovativ wirkt

1. **Echte Platte auf der Küche:** Der Kunde sieht seine Maserung auf der geplanten Arbeitsplatte.
2. **Live-Preis beim Zeichnen:** Jede Maßänderung aktualisiert die unverbindliche Schätzung.
3. **3D-Ansicht auf Knopfdruck:** aus dem 2D-Plan erzeugt, am Handy drehbar.
4. **Kundenlink:** Plan, Material, Angebot und Annahme auf einer Seite.
5. **QR-Codes:** Platte oder Projekt scannen und direkt arbeiten.

## CSV-Import

Importierbar sind Material, Platten (Anfangsbestand), Preise, Leistungen, Lieferanten, Partner, Kunden und Möbelvorlagen. Belege wie Angebote und Rechnungen werden nicht importiert.

- Mustervorlage je Bereich zum Herunterladen
- Spaltenzuordnung und Vorschau vor dem Import
- Fehlerliste je Zeile, Erkennung von Duplikaten, Rückgängig je Import
- CSV-Export derselben Daten

## Seiten der Webseite

| Seite | Inhalt |
| --- | --- |
| Anmeldung | Login, zweiter Faktor, Passwort zurücksetzen |
| Start | je Rolle: offene Freigaben, Termine, Aufgaben, Warnungen |
| Material und Platten | Liste, Detail, Buchen, Teilen, Scannen, Inventur |
| Bestellungen | Lieferanten, Bestellungen, Wareneingang |
| Kunden | Stammdaten und Verlauf je Firma |
| Schätzungen und Angebote | Liste, Editor, Freigabe, PDF, Vorlagen |
| Planer | CAD-Zeichnung mit Mengenliste |
| Projekte | Übersicht, Pläne, Fotos, Aufgaben, Zeiten, Reklamationen |
| Kalender | Termine und Ressourcen |
| Zeiterfassung | Stempeln, Monatsübersicht |
| Rechnungen | Liste, Detail, Zahlungen, Export |
| Auswertungen | Marge je Partner und Material, Angebotsquote, Lagerwert, Ladenhüter (nur Geschäftsführung) |
| Verwaltung | Partner, Benutzer, Gruppen, Preise, Einstellungen, Import, Protokoll |
| Kundenansicht | Link mit Plan, Schätzung oder Angebot, Reklamation |
| Stempelprüfung | öffentlich; nur Nummer, Version, Datum, Gültigkeit |
| Impressum und Datenschutz | Pflichtseiten |

**Einstellungen:** Firmendaten und Logo, Nummernkreise, Stundensätze, Stunden je Personentag, USt-Sätze, Verschnitt, Mindestmarge, Vormerkdauer, Angebotsgültigkeit, Zahlungsziel, Textbausteine, Erinnerungsfristen.

## Datenmodell

| Objekt | Wichtigste Felder und Bezüge |
| --- | --- |
| Firma | Art (Kama, Partner), Adresse, UID, Partnerrabatt |
| Benutzer | Firma, E-Mail, Gruppen, Zusatzrechte, aktiv |
| Kunde | gehört zu einer Firma; Privat oder Unternehmen, UID |
| Material | Art, Stärke, Oberfläche, Lieferant, Partnerstatus |
| Platte | Material, Maße, Charge, Lagerplatz, Status, Ursprungsplatte |
| Lagerbuchung | Platte, Art, Person, Zeit, Projekt |
| Leistung und Preis | Einheit, VK, gültig ab |
| EK und Marge | eigene Tabelle, nur für die Geschäftsführung |
| Angebot und Version | Kunde, Firma, Status, Positionen, gültig bis |
| Freigabe | Version, Person, Zeit, Prüfcode |
| Projekt | Angebot, Phase, Übergabe, Gewährleistungsende |
| Datei | Projekt, Art, Version, Sichtbarkeit |
| Aufgabe, Termin, Zeiteintrag | Projekt, Person, Beginn, Ende |
| Reklamation | Projekt, Status, Frist, Verlauf |
| Rechnung und Zahlung | Angebot, Art, Nummer, Positionen, Betrag |
| Bestellung | Lieferant, Positionen, Status, Liefertermin |
| Protokoll | wer, was, wann, alter und neuer Wert |
| Lieferant | Name, Kontakt, übliche Lieferzeit |
| Aufmaß und Plan | Angebot oder Projekt, Version, Maße, Zeichnungsdaten, Fotos |
| Vorlage und Erinnerung | Angebots- und Möbelvorlagen; Auslöser, Empfänger, Fälligkeit |

## Technik, Sicherheit und Datenschutz

- **Vorschlag:** Next.js und Supabase (PostgreSQL, Login, Dateien, Zugriffsregeln), Hosting in der EU
- Zugriffsregeln auf Zeilen schützen keine einzelnen Spalten; EK und Marge liegen deshalb in eigenen Tabellen
- Zwei-Faktor-Anmeldung, Pflicht für Geschäftsführung und Angebotsbefugte; mindestens zwei Konten der Geschäftsführung
- Dateien privat, Zugriff nur über befristete Links
- PDF, Nummern, Stempel und Erinnerungen erzeugt der Server
- Tägliche Sicherung und geprobte Wiederherstellung; getrennte Testumgebung
- Installierbar am Handy; Aufmaß und Fotos funktionieren ohne Netz und werden später übertragen
- E-Mail-Dienst mit korrekt eingerichtetem SPF und DKIM
- DSGVO: Verzeichnis der Verarbeitungen, Verträge mit Hosting- und E-Mail-Anbieter, Löschkonzept mit Rücksicht auf Aufbewahrungsfristen

## Ausbaustufen und Abnahme

Die erste nutzbare Version sind die Stufen 1 und 2. Jede Stufe gilt als fertig, wenn ihre Prüfungen bestehen.

| Stufe | Inhalt | Fertig, wenn |
| --- | --- | --- |
| 1 Grundlage und Lager | Login, Gruppen, Stammdaten, CSV, Platten, Buchungen, Teilen, QR | ein Partnerkonto EK auch über die Schnittstelle nicht abrufen kann; eine Platte gebucht, geteilt und neu etikettiert werden kann |
| 2 Schätzung und Angebot | Preise, Katalog, Vorlagen, Vormerkung, Freigabe, Stempel, Partnerwege, Kundenlink, einfaches Aufmaß, zugehörige Erinnerungen | das Rechenbeispiel auf den Cent stimmt; jede nicht freigegebene Fassung den Hinweis trägt; eine freigegebene unveränderbar ist |
| 3 Projekte | Portal, Projekt-QR, Fotos, Reklamationen, Abnahme am Handy, Kalender, Zeiterfassung, Bestellungen, Gruppe Montage | ein Montage-Konto nur zugewiesene Projekte ohne Preise sieht; Zeiten per QR landen |
| 4 Rechnungen und Auswertung | Rechnungsarten, Zahlungen, Mahnungen, Export, Nachkalkulation, Auswertungen | die Steuerberatung Musterrechnungen und Export bestätigt; Storno und Nummernfolge stimmen |
| 5 CAD in 2D | Planer, Mengenübernahme, Fugen, Maserung, Warnungen, PDF, DXF | eine L-Küche die richtigen Positionen erzeugt; ein zu großes Teil gemeldet wird |
| 6 Darstellung | 3D-Ansicht, Plattenfoto auf der Küche | der Kunde beides am Handy über den Link sieht |
| Später | Verschnittoptimierung, CNC, Materialpass, Restebörse |  |

Bis Stufe 4 steht, schreibt Kama Rechnungen wie bisher.

## Offene Fragen

### An Kama

- [ ] Bekommt ein Partner eine Provision, wenn er im Namen von Kama anbietet, und darf er für Kama abschließen?
- [ ] Darf ein Partner im Namen von Kama Rabatt geben, und bis wie viel?
- [ ] Sollen Inventarbefugte beim Einbuchen den EK sehen und eintragen?
- [ ] Ab welcher Größe wird ein Rest als Reststück geführt statt als Abfall?
- [ ] Welche Stundensätze, Verschnittfaktoren und Zahlungsziele gelten?
- [ ] Welche CAD- oder CNC-Software nutzt Kama heute?
- [ ] Womit schreibt Kama heute Rechnungen, und soll die App das ersetzen?
- [ ] Wer betreibt und wartet die App nach dem Start?

### An die Steuerberatung

- [ ] Wann gilt bei Küchenstudios der Übergang der Steuerschuld?
- [ ] Welches Exportformat wird gebraucht?
- [ ] Werden Bar- oder Kartenzahlungen vor Ort angenommen?

### An den Anwalt

- [ ] Wortlaut des Unverbindlich-Hinweises und der Klausel „Abrechnung nach Naturmaß“
- [ ] Rücktrittsrecht bei Online-Annahme, AGB und Datenschutzerklärung

---

## Kritische Prüfung

Zum Bauen der Stufen 1 bis 3 reicht das Lastenheft. Vor Rechnungen und Online-Annahme braucht es Steuerberatung und Anwalt. Das größte Risiko ist der Umfang.

### Gefundene Lücken und Widersprüche

| Befund | Folge | Lösung |
| --- | --- | --- |
| Aufmaß war erst im Projekt, also nach dem verbindlichen Angebot | Preis bindet auf geschätzten Maßen | Aufmaß vor der Freigabe |
| Vertragspartner beim eigenen Angebot des Partners war offen | Unklar, wer haftet und wen Kama abrechnet | zwei Wege getrennt geregelt |
| Dieselbe Platte konnte mehrfach angeboten werden | Zusagen ohne Material | Vormerkung mit Ablauf |
| „Lieferbar“ hatte keinen Bestellablauf | Material fehlt zum Montagetermin | Bestellungen mit Liefertermin |
| Ein Partner war nur ein einzelnes Konto | Studios mit mehreren Personen passen nicht | Partnerfirma mit Benutzern |
| EK-Schutz war nur als Regel formuliert | EK könnte über die Schnittstelle lesbar sein | eigene Tabellen und Abnahmetest |
| Rechnungen waren nur ein Stichwort | steuerliche Fehler | Regeln und Pflichtangaben ergänzt, Prüfung offen |
| Online-Annahme ohne Verbraucherrechte | möglicher Rücktritt | vor dem Start klären |
| Projektzeit und Arbeitszeit waren vermischt | arbeitsrechtliches Risiko | getrennt, Entscheidung offen |
| Freigebende sollten die Marge prüfen, dürfen aber keinen EK sehen | Prüfung nicht möglich | System prüft die Mindestmarge; darunter gibt nur die Geschäftsführung frei |
| Kundenlink hätte beim Partnerweg Kama-Preise zeigen können | Endkunde sieht den Partnerpreis | Preise im Link nur beim Angebot im Namen von Kama |

### Risiken beim Bauen

| Risiko | Warum | Gegenmaßnahme |
| --- | --- | --- |
| Umfang | Lager, Angebote, Portal, Kalender, Zeiten, Rechnungen und CAD sind für eine Person sehr viel | Stufe 1 und 2 zuerst produktiv nutzen |
| CAD und 3D | technisch am schwierigsten | nur Rechtecke und L-Formen, erst Stufe 5 |
| Plattenfoto | Fotos sind verzerrt und uneinheitlich | feste Aufnahmeregel, vorher mit 5 Platten testen |
| Rechnungsmodul | hoher Pflegeaufwand bei Rechtsänderungen | Anbindung an ein fertiges Rechnungsprogramm prüfen |
| Werkstattalltag | Staub, Wasser, schlechtes Netz | robuste Etiketten, große Bedienflächen, Offline-Erfassung |
| Datenschutz | Fotos aus Wohnungen, Daten von Mitarbeitern | Sichtbarkeit, Löschkonzept, Verträge |
| Abhängigkeit von einer Person | Kama arbeitet täglich damit | Wartung, Zugänge und Dokumentation vorab regeln |

### Empfehlung

1. Mit Kama die offenen Fragen klären und Stufe 1 und 2 als ersten Auftrag festlegen.
2. Vor dem Programmieren Start, Angebotseditor und Plattenansicht als Entwurf zeigen.
3. Rechnungen erst bauen, wenn die Steuerberatung zwischen Eigenbau und fertigem Programm entschieden hat.
4. Den Aufwand je Stufe schriftlich vereinbaren und Änderungen als Nachtrag führen.