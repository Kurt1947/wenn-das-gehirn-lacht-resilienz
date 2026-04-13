# Security Audit (Priorisiert)

Datum: 2026-03-18
Scope: Frontend (React/Vite/Capacitor), Supabase (DB/RLS/Storage), Edge Function `generate-image`, Key-Handling

## Umsetzungsstatus (Codebasis)
- Erledigt: Punkte 1, 2, 3, 4, 5, 6, 7, 8 (per Code-/Migrations-Änderungen umgesetzt)
- Erledigt: Punkt 9 (Audit ausgeführt, aktuell 0 bekannte npm-Schwachstellen)
- Offen als Betriebsaufgabe: Secret-Rotation, Migration/Deploy in produktiver Supabase-Umgebung, Alerts aktivieren

## Bewertungsmodell
- Gewichtung 10 = kritisch (direktes Missbrauchs-/Kostenrisiko)
- Gewichtung 7-9 = hoch (Datenabfluss/Manipulation wahrscheinlich)
- Gewichtung 4-6 = mittel (reales Risiko, aber weniger direkt)
- Gewichtung 1-3 = niedrig (Hardening)

---

## 1) [10/10] Edge Function kann für API-Kosten missbraucht werden
**Risiko**
- `generate-image` kann ohne echte Benutzeridentität aufgerufen werden und verwendet serverseitig `LOVABLE_API_KEY`.
- Angreifer können automatisiert massenhaft Bildgenerierungen auslösen (Kostenexplosion).

**Nachweis**
- `supabase/functions/generate-image/index.ts:13-18` (Nutzung `LOVABLE_API_KEY` + `SUPABASE_SERVICE_ROLE_KEY`)
- `supabase/functions/generate-image/index.ts:23-27` (Fallback auf Guest-UUID)
- `supabase/functions/generate-image/index.ts:52-64` (direkter Upstream-Aufruf je Request)

**Maßnahmen**
- JWT-Verifikation für die Function strikt erzwingen (`verify_jwt = true`, keine Gast-Bypass-Logik).
- Request nur für authentifizierte User erlauben (`401` wenn kein gültiger User).
- Serverseitiges Rate-Limiting pro User/IP/Device (z. B. 5 req/10 min, Burst-Limit).
- Harte monatliche/daily Budget-Caps + Circuit Breaker (bei 402/429 automatischer Stopp).
- Bot-Schutz vor Function-Aufruf (Turnstile/hCaptcha o.ä.).

Status: umgesetzt inkl. Hard-Cost-Limits (`IMAGE_DAILY_USER_LIMIT`, `IMAGE_DAILY_GLOBAL_LIMIT`, `IMAGE_GENERATION_ENABLED`).

---

## 2) [10/10] RLS auf `sessions` ist vollständig offen (Lesen/Schreiben/Löschen)
**Risiko**
- Jeder mit Anon-Key kann alle Sessions lesen, verändern und löschen.
- Vollständiger Datenabfluss und Datenmanipulation möglich.

**Nachweis**
- `supabase/migrations/20260224112359_aae778c5-400a-492f-bbac-25ed68b26488.sql:9-23` (`USING/WITH CHECK (true)` für SELECT/INSERT/UPDATE/DELETE)
- `src/pages/Gallery.tsx:37` (`select("*")` holt dadurch alles)

**Maßnahmen**
- Sofort neue Migration: offene Policies droppen.
- Policies auf User-Besitz zurückführen (mind. `auth.uid() = user_id`).
- Falls anonym nötig: separate abgesicherte Architektur (siehe Punkt 4), nicht `true`-Policies.

---

## 3) [9/10] Service-Role Function erlaubt indirekt unautorisierte Objektlöschung
**Risiko**
- Über `momentbildUrl` wird ein Bucket-Pfad extrahiert und per Service-Role gelöscht.
- Mit manipulierten URLs können fremde Dateien gelöscht werden.

**Nachweis**
- `supabase/functions/generate-image/index.ts:127-132`

**Maßnahmen**
- Niemals Pfad aus clientgelieferter URL vertrauen.
- Stattdessen serverseitig nur Objekte löschen, die dem authentifizierten User gehören (Prefix-Check `auth.uid()/...`).
- Optional: Delete komplett clientseitig über RLS-regulierte Storage-Policies durchführen.

---

## 4) [9/10] Device-ID wird als Identität verwendet (leicht spoofbar)
**Risiko**
- `device_id` liegt in `localStorage` und kann beliebig geändert werden.
- In Kombination mit offenen Policies vollständige Kontoübernahme/Impersonation.

**Nachweis**
- `src/lib/device-id.ts:1-9`
- `src/components/process/KraftortStep.tsx:104-113` (`user_id: deviceId`)
- `supabase/migrations/20260223153512_1fcbf955-8313-442e-9a3a-65c874d09d6d.sql:1` (FK auf `auth.users` entfernt)

**Maßnahmen**
- Auf echtes Supabase Auth umstellen und `user_id = auth.uid()` erzwingen.
- FK auf `auth.users(id)` wiederherstellen.
- Falls „guest mode“ erforderlich: serverseitig signierte, kurzlebige Tokens statt frei setzbarer LocalStorage-ID.

---

## 5) [8/10] Keine Input-Limits/Validierung in `generate-image`
**Risiko**
- Sehr große oder manipulierte Payloads können Token-/Bildkosten und Laufzeit massiv erhöhen.

**Nachweis**
- `supabase/functions/generate-image/index.ts:29` (direktes `req.json()` ohne Schema)
- `supabase/functions/generate-image/index.ts:46` (Promptbau aus unvalidierten Inputs)

**Maßnahmen**
- Zod/Valibot-Schema in Function: Typen, Wertebereiche, Max-Length (z. B. `freitext <= 500`).
- Whitelist für `type` (`momentbild|kraftort`), Slider jeweils 0..100.
- Hard timeout + Request size limits.

---

## 6) [7/10] CORS ist global offen auf der kostenrelevanten Function
**Risiko**
- Fremde Origins können Browser-Clients gegen eure Function laufen lassen.

**Nachweis**
- `supabase/functions/generate-image/index.ts:5` (`Access-Control-Allow-Origin: *`)

**Maßnahmen**
- Origin-Allowlist (Produktionsdomain + ggf. App-Scheme).
- Preflight strikt halten; nur benötigte Headers/Methods erlauben.

---

## 7) [6/10] Geheimnis-/Key-Hygiene im Repo unzureichend
**Risiko**
- `.env` ist nicht ignoriert; versehentliches Commit wahrscheinlich.
- Build-Artefakte im Repo enthalten produktive Endpunkte/anon token (nicht geheim, aber Angriffsfläche klar sichtbar).

**Nachweis**
- `.gitignore:1-24` (kein `.env`/`.env*` Eintrag)
- `.env:1-3` (produktive Supabase-Werte)
- `ios/App/App/public/assets/index-BgpsS5fS.js:...` (eingebettete URL/anon key)

**Maßnahmen**
- `.env`, `.env.*` in `.gitignore` aufnehmen; `.env.example` bereitstellen.
- Falls jemals sensible Keys committed wurden: sofort rotieren.
- Build-Ordner (`dist`, `ios/.../public`) nicht versionieren oder nur kontrolliert releasen.

---

## 8) [4/10] Öffentliches Storage-Bucket ohne zusätzliche Zugriffsschicht
**Risiko**
- Bilder sind über Public URL abrufbar; Datenschutz-/Indexing-Risiko.

**Nachweis**
- `supabase/migrations/20260217075004_bc4e5869-ad04-4966-9565-67df639dcd65.sql:51` (`public = true`)
- `supabase/migrations/20260217075004_bc4e5869-ad04-4966-9565-67df639dcd65.sql:56-58` (öffentliche Select-Policy)

**Maßnahmen**
- Bucket auf `public=false` umstellen.
- Signierte URLs mit kurzer TTL statt Public URLs.

---

## 9) [3/10] Positivbefund: keine bekannten npm-Vulnerabilities
**Nachweis**
- `npm audit --json` → 0 bekannte Vulnerabilities (Stand Audit-Lauf).

**Hinweis**
- Trotzdem regelmäßige Scans in CI behalten (SCA + Dependabot/Renovate).

---

## Empfohlene Reihenfolge (Umsetzung)
1. **Sofort heute**: Punkte 1, 2, 3 (Kosten- und Daten-Notfallrisiken)
2. **Danach**: Punkt 4 und 5 (Identität + Input-Gates)
3. **Diese Woche**: Punkt 6, 7, 8 (Hardening + Hygiene)
4. **Fortlaufend**: Punkt 9 (Monitoring/Update-Disziplin)

## Konkreter Incident-Response-Block (jetzt)
1. Supabase + Lovable/API-Schlüssel rotieren (falls jemals unsicher geteilt/gecommitted).
2. Edge Function vorübergehend deaktivieren oder hinter Auth-Check + Rate-Limit setzen.
3. Offene RLS-Policies sofort schließen und Zugriff testen.
4. Kosten-/Usage-Alerts in Supabase und AI-Provider aktivieren.
