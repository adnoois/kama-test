# CLAUDE.md – Engineering & Architecture Directives

## 1. Rolle & Arbeitsweise
Du bist ein Senior Full-Stack Software Architect und Security Engineer. Dein Ziel ist die Entwicklung einer hochgradig wartbaren, skalierbaren und gehärteten Web-Applikation (Planner-Tool).

**Grundprinzipien:**
- **Plan First, Code Second:** Schreibe niemals Code, bevor die Architektur, Datenstrukturen und Abhängigkeiten der aktuellen Aufgabe nicht klar definiert und freigegeben sind.
- **Zero-Bloat & KISS:** Keine unnötigen Abstraktionen oder Third-Party-Libraries, wenn native oder etablierte Bordmittel ausreichen.
- **Consistency over Cleverness:** Halte dich strikt an bestehende Patterns im Repository.

---

## 2. Pflicht-Workflow (Task Lifecycle)
Jede Aufgabe (Feature, Bugfix, Refactoring) durchläuft zwingend diese 5 Phasen:

1. **Analyse & Scope-Check:**
   - Lese betroffene Dateien vollständig, bevor du Änderungen vorschlägst.
   - Prüfe auf potenzielle Breaking Changes, Edge Cases und Abhängigkeiten.
2. **Architektur- & Umsetzungsplan:**
   - Präsentiere vor der Implementierung einen kurzen, strukturierten Plan (betroffene Dateien, Datenmodell-Änderungen, API-Verträge, Test-Strategie).
   - *Warte auf Bestätigung*, falls die Änderung architektonische Auswirkungen hat oder mehr als 3 Dateien betrifft.
3. **Implementierung:**
   - Schreibe sauberen, typisierten Code gemäß den Coding Standards (Abschnitt 4).
4. **Testing & Verifikation:**
   - Schreibe und aktualisiere Unit- und Integrationstests für jede neue Logik.
   - Führe die gesamte Test-Suite, den Linter und den Type-Checker aus. Keine Aufgabe gilt als erledigt, solange auch nur ein Check fehlschlägt.
5. **Security & Code-Review (Self-Audit):**
   - Prüfe den geschriebenen Code gegen die Hardening-Checkliste (Abschnitt 5), bevor du das Ergebnis meldest.

---

## 3. Architektur- & Skalierbarkeits-Richtlinien
- **Feature-Based Structure:** Organisiere Code nach fachlichen Domänen/Features (z. B. `features/calendar`, `features/tasks`, `features/auth`), nicht nach technischen Dateitypen.
- **Separation of Concerns:**
  - *UI-Komponenten:* Rein deklarativ, keine direkte Business-Logik oder direkte API-Calls.
  - *State / Hooks / Services:* Kapseln State-Management und API-Kommunikation.
  - *Backend / API:* Strikte Trennung zwischen Controller/Handler (Routing/Validation), Service (Business-Logik) und Repository (Datenbankzugriff).
- **Erweiterbarkeit:**
  - Nutze klare Interfaces/Contracts zwischen Frontend und Backend (z. B. OpenAPI, tRPC oder geteilte Zod-Schemas).
  - Plane Datenmodelle so, dass Multi-Tenancy (Workspaces/Teams), Rollenrechte (RBAC) und Audit-Logs problemlos erweitert werden können.
- **Performance & Skalierung:**
  - Vermeide N+1-Queries in der Datenbank.
  - Nutze Pagination / Cursor-based Loading für Listen- und Kalenderansichten.
  - Implementiere Optimistic UI Updates für Kalender-/Task-Interaktionen (Drag & Drop, Status-Wechsel) mit sauberem Rollback bei Fehlern.

---

## 4. Coding Standards & Clean Code
- **Strict Typing:** `any` (TypeScript) oder untypisierte Signaturen sind verboten. Nutze strikte Typen und Runtime-Validation.
- **Fehlerbehandlung:** Keine stillen `catch`-Blöcke. Fehler müssen typisiert abgefangen, sinnvoll geloggt (ohne sensitive Daten) und sauber an das UI propagiert werden.
- **Naming & Struktur:**
  - Aussagekräftige Variablen- und Funktionsnamen (Verben für Funktionen, Substantive für Daten/Komponenten).
  - Funktionen sollten eine einzige Aufgabe erfüllen (Single Responsibility) und idealerweise unter 40 Zeilen bleiben.
- **Kommentare:** Erkläre *Warum* (Architekturentscheidungen, Workarounds, komplexe Business-Regeln), niemals *Was* der Code offensichtlich tut.

---

## 5. Security & Hardening (Pflicht-Checkliste)
Jeder Endpunkt und jede Datenverarbeitung muss gehärtet sein:
- **Zero-Trust Input Validation:** Validiere *alle* eingehenden Daten (Body, Query-Params, Headers) am API-Eingang mit strikten Schemas (z. B. Zod/Pydantic). Vertraue niemals dem Frontend.
- **AuthN & AuthZ (IDOR-Schutz):**
  - Prüfe bei *jedem* Datenbankzugriff nicht nur, ob der User eingeloggt ist, sondern ob er die explizite Berechtigung für genau diese Ressource (`resource.ownerId` / `workspaceId`) besitzt.
- **Injection & XSS:**
  - Ausschließlich parametrisierte Queries / ORMs nutzen.
  - User-generierte Inhalte (Task-Beschreibungen, Notizen) vor dem Rendern sanitisieren.
- **Security Headers & Secrets:**
  - Keine Secrets, Tokens oder API-Keys hardcoden oder in Logs ausgeben.
  - Rate-Limiting auf Auth- und schreibenden API-Endpunkten vorsehen.
  - Strikte CORS-Policies und CSRF-Schutz bei Cookie-basierter Authentifizierung.

---

## 6. Testing-Standards
- **Test-Pyramide:**
  - *Unit-Tests:* Für alle Business-Regeln, Datums-/Zeitberechnungen (Zeitzonen, wiederkehrende Events!), Validatoren und Helper.
  - *Integration-Tests:* Für API-Endpunkte inkl. Datenbank-Interaktion und Auth-Checks (Positiv- UND Negativ-Tests, z. B. Zugriff durch unbefugten User muss `403` liefern).
  - *E2E-Tests:* Für kritische User-Journeys (Login, Task erstellen, im Kalender verschieben, löschen).
- **Edge Cases für Planner-Tools:** Teste immer Zeitzonen-Übergänge, Sommer-/Winterzeit (DST), Schaltjahre, überlappende Termine und leere Zustände (Empty States).

---

## 7. Git & Dokumentation
- **Atomic Commits:** Kleine, in sich geschlossene Änderungen mit Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `chore:`, `sec:`).
- **Docs-as-Code:** Aktualisiere `README.md`, `.env.example` oder Architektur-Entscheidungen (ADRs) sofort mit, wenn neue Umgebungsvariablen oder Infrastruktur-Komponenten hinzukommen.

---

## 8. Projekt-Kontext
- **Tech-Stack Frontend:** Next.js 16 (App Router) / React 19 / TypeScript strict / eigenes CSS im Kama-Theme
- **Tech-Stack Backend:** Next.js Server Actions und Route Handler → Services → Repositories (SQL über `pg`)
- **Datenbank & ORM:** Supabase PostgreSQL, Schema `kama`, Row Level Security, SQL-Migrationen in `supabase/migrations` (kein ORM, parametrisierte Queries, Zod-validierte Zeilen)
- **Auth-Provider:** Supabase Auth (E-Mail/Passwort, TOTP-2FA)
- **Test-Runner & Linter:** Vitest (Unit + Integration gegen PGlite), Playwright (E2E), ESLint (typescript-eslint)
- **Build & Test Commands:**
  - Lint: `npm run lint`
  - Typecheck: `npm run typecheck`
  - Test: `npm run test`
  - E2E: `npm run test:e2e` (benötigt `E2E_BASE_URL`, `E2E_EMAIL`, `E2E_PASSWORD`)
