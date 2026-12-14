# Kama Planner

Web-App für **Kama Steinprojekte**: Lager und Platten, Kostenschätzungen und Angebote mit Freigabestempel,
Projektportal, Kalender, Zeiterfassung, Rechnungen, 2D-CAD-Planer mit 3D-Ansicht. Partner
(Küchenstudios) arbeiten direkt darin, Endkunden über einen Link. Gestaltung nach
[kama-naturstein.at](https://kama-naturstein.at): Anthrazit, Hellgrau und Gelb als Akzent, Abel/Montserrat, runde Buttons.

Grundlage ist das Lastenheft [`spezfikationen.md`](spezfikationen.md). Die Arbeitsregeln stehen in [`claude.md`](claude.md).

## Technik

| Bereich | Wahl |
| --- | --- |
| Frontend | Next.js 16 (App Router, Server Components, Server Actions), React 19, TypeScript strict, eigenes CSS |
| Backend | Next.js-Server: Actions/Route-Handler → Services → Repositories (SQL) |
| Datenbank | Supabase PostgreSQL, Schema `kama`, Row Level Security, SQL-Migrationen |
| Auth | Supabase Auth mit TOTP-2FA (Pflicht für Geschäftsführung und Angebotsbefugte) |
| Dateien | Supabase Storage, privater Bucket, befristete Links |
| Validierung | Zod an jedem Eingang (Actions, Routen, CSV) |
| PDF/QR | pdf-lib, qrcode (beides serverseitig) |
| Tests | Vitest (Unit + Integration gegen PGlite = echtes Postgres), Playwright (E2E) |

Architekturentscheidungen: [`docs/adr`](docs/adr).

## Demomodus (lokal, ohne Supabase)

```bash
npm install
npm run demo          # http://localhost:3000
npm run demo:reset    # Demodaten löschen, beim nächsten Start neu anlegen
```

Der Demomodus (`KAMA_DEMO=1`) nutzt ein eingebettetes Postgres (PGlite) in `.demo-data/` mit denselben Migrationen
und Zugriffsregeln wie die echte App, eine lokale Dateiablage und ein Postfach in der App (`/demo`) statt E-Mail-Versand.
Die Anmeldung erfolgt per Klick auf eine Rolle (Geschäftsführung, Büro mit Freigaberecht, Lager, Montage, Partner).
Beispieldaten: Material mit Plattenfotos, Platten und Reste, Leistungskatalog, Kunden, ein angenommenes Angebot
(Rechenbeispiel) mit Projekt, Plan, Terminen, Zeiten und Anzahlungsrechnung, eine Schätzung zur Freigabe und eine
Partnerschätzung. **Nie produktiv verwenden:** Im Demomodus gibt es keine Passwortprüfung.

## Einrichten

1. Supabase-Projekt in der **EU** anlegen. Unter *Auth → MFA* TOTP aktivieren. Unter *Auth → URL Configuration*
   `APP_URL` und `APP_URL/auth/callback` eintragen. SMTP mit SPF/DKIM einrichten.
2. `.env.example` nach `.env.local` kopieren und ausfüllen.
3. Abhängigkeiten installieren und Datenbank migrieren:
   ```bash
   npm install
   node --env-file=.env.local scripts/migrate.mjs     # oder: supabase db push
   node --env-file=.env.local scripts/seed.mjs gf@kama-naturstein.at "Vorname Nachname"
   ```
   Das Seed-Skript legt die Firma Kama, das erste Konto der Geschäftsführung (per Einladung),
   Beispielleistungen, Möbelvorlagen und Lagerplätze an. Ein **zweites Geschäftsführungskonto** danach in der
   Verwaltung anlegen (Vorgabe aus dem Lastenheft).
4. Starten: `npm run dev` → http://localhost:3000
5. Erinnerungen: `POST /api/cron/erinnerungen` mit `Authorization: Bearer $CRON_SECRET`, z. B. alle
   15 Minuten (siehe `vercel.json`) oder per `pg_cron`. Der Job lässt abgelaufene Angebote und
   Vormerkungen verfallen, legt Erinnerungen an und versendet E-Mails.

## Befehle

| Zweck | Befehl |
| --- | --- |
| Lint | `npm run lint` |
| Typecheck | `npm run typecheck` |
| Unit- und Integrationstests | `npm run test` |
| E2E (laufende App und Testprojekt nötig) | `E2E_BASE_URL=… E2E_EMAIL=… E2E_PASSWORD=… npm run test:e2e` |
| Alles | `npm run check` |

Die Integrationstests brauchen weder Docker noch Supabase. Sie starten Postgres im Prozess (PGlite),
spielen alle Migrationen ein und prüfen RLS, Trigger und Services.

## Aufbau

```
supabase/migrations/   Schema, RLS-Policies, Guard-Trigger (Quelle der Wahrheit für Rechte)
src/features/<bereich> domain.ts (reine Logik) · repository.ts · service.ts · actions.ts · schemas.ts
src/app/(app)/…        geschützte Seiten (Login nötig)
src/app/k/[token]      Kundenansicht (Link) · src/app/pruefen/[code] Stempelprüfung
src/app/api/…          Dateien, PDFs, Exporte, Kalender-Abo, Cron
tests/integration      Datenbank-Tests inkl. Abnahmekriterien
```

## Abnahmekriterien des Lastenhefts – wo geprüft

| Stufe | Kriterium | Test |
| --- | --- | --- |
| 1 | Partnerkonto kann EK auch über die Schnittstelle nicht abrufen | `tests/integration/inventory.test.ts` |
| 1 | Platte buchen, teilen, neu etikettieren | `inventory.test.ts`, Etikett-PDF `documents.test.ts` |
| 2 | Rechenbeispiel stimmt auf den Cent | `src/features/pricing/calc.test.ts`, `offers.test.ts` |
| 2 | Jede nicht freigegebene Fassung trägt den Hinweis | `src/features/documents/offer-pdf.test.ts` |
| 2 | Freigegebene Fassung ist unveränderbar | `offers.test.ts` (Service und Datenbank) |
| 3 | Montage sieht nur zugewiesene Projekte ohne Preise; Zeiten per QR landen | `projects.test.ts` |
| 4 | Storno und Nummernfolge stimmen | `invoices.test.ts` (Musterrechnungen/Export bestätigt die Steuerberatung) |
| 5 | L-Küche erzeugt richtige Positionen; zu großes Teil wird gemeldet | `src/features/planner/geometry.test.ts` |
| 6 | 3D-Ansicht und Plattenfoto am Handy über den Link | Kundenansicht `/k/<token>` (manuell bzw. E2E) |

## Annahmen (bis Kama entscheidet)

Werte mit „Vorschlag“ aus dem Lastenheft sind in den **Einstellungen** änderbar. Weitere Annahmen:

- Rechnungs- und Angebotsaussteller ist die **Kama Steinprojekte GmbH** (Daten aus dem Impressum von kama-naturstein.at).
  Ist eine andere GmbH zuständig (Handels GmbH, Verlegung GmbH), das in den Einstellungen ändern.
- Nur die Geschäftsführung sieht und pflegt den EK. Inventarbefugte buchen ein, ohne den EK zu sehen;
  der EK kommt aus dem Materialpreis.
- Partner geben im Namen von Kama **keinen Rabatt**, nur Kama.
- Die Mindestgröße für Reststücke (300 × 200 mm) ist einstellbar; kleinere Reste gelten als Verschnitt.
- Annahme im Namen von Kama erfolgt durch den Endkunden per Link oder wird von Kama erfasst. Beim Partnerweg
  nimmt der Partner das Kama-Angebot an.
- Kein Bargeld. Projektzeiten sind keine gesetzliche Arbeitszeitaufzeichnung.

## Offene Punkte vor dem Produktivstart

- Wortlaut von Hinweis, AGB, Datenschutzerklärung und Rücktrittsrecht prüft ein Anwalt (`/datenschutz` ist ein Entwurf).
- Exportformat und Übergang der Steuerschuld für Küchenstudios klärt die Steuerberatung.
- Verträge zur Auftragsverarbeitung mit Supabase und dem E-Mail-Anbieter, Löschkonzept, tägliche Sicherung mit geprobter Wiederherstellung.
