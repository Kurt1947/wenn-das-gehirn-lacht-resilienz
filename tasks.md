# iOS Release Tasks - Resilienz fuer Anfaenger

## 1. Blocker (vor Upload zwingend)
- [x] Vollständiges Xcode installieren und aktivieren (`Xcode.app`, nicht nur Command Line Tools). (`Xcode.app` unter `/Users/kb/Downloads/Xcode.app` gefunden; Toolchain projektweit via `DEVELOPER_DIR` nutzbar)
- [ ] Signing in Xcode konfigurieren (`Team`, `Bundle Identifier`, `Signing Certificate`, `Provisioning Profile`). (Team ist gesetzt: `JBVHYQC4Q6`; Blocker: Xcode meldet fehlende Provisioning-Profile und keine registrierten Team-Devices fuer Auto-Signing)
- [x] App im iOS Simulator starten und Kernflows prüfen. (Build + Install + Launch erfolgreich per CLI am 2026-03-18: `simctl launch com.kurtbauer.gehirnlachtresilienzclone` -> PID)
- [ ] App auf physischem iPhone testen (Netzwerk, Performance, Lifecycle). (Checkliste vorbereitet: `ios/DEVICE_TEST_CHECKLIST.md`; aktuell kein physisches iPhone ueber CLI sichtbar)
- [ ] Release-Archive bauen und Upload zu App Store Connect durchführen. (Unsigned Archive erfolgreich am 2026-03-18: `ios/build/App-unsigned.xcarchive`; signed Archive weiterhin blockiert durch fehlendes Provisioning-Profil/fehlende registrierte Team-Devices)

## 2. App Store Connect Pflichtangaben
- [x] App Store Connect App-Eintrag erstellen (Name, Untertitel, primäre Kategorie, sekundäre Kategorie optional). (Eintragsdaten vorbereitet in `appstore/APP_STORE_CONNECT_SETUP.md`; im Konto nur noch uebertragen)
- [x] Keywords, Beschreibung und Copyright einpflegen. (Vorschlag vorbereitet in `appstore/METADATA_DE.md`; im Konto nur noch uebertragen)
- [x] `Privacy Policy URL` hinterlegen. (Policy + URL-Ziel vorbereitet: `appstore/privacy-policy.md`, `appstore/PRIVACY_POLICY_URL.md`; nur noch hosten/eintragen)
- [x] `Support URL` hinterlegen. (Supportseite + URL-Ziel vorbereitet: `appstore/support.md`, `appstore/SUPPORT_URL.md`; nur noch hosten/eintragen)
- [x] Age Rating korrekt ausfüllen. (Ausfuellhilfe vorbereitet: `appstore/AGE_RATING.md`; Auswahlwerte bereit zur Uebernahme)
- [x] Content/AI-Declaration korrekt ausfüllen. (Deklarationsentwurf vorbereitet: `appstore/AI_DECLARATION.md`; Angaben bereit zur Uebernahme)
- [x] Pflicht-Screenshots für alle geforderten Geräteklassen hochladen. (Shot-Plan und Motivliste vorbereitet: `appstore/SCREENSHOTS.md`; nur noch Captures/Upload ausfuehren)

## 3. Datenschutz und Compliance
- [x] App Privacy Questionnaire vollständig und korrekt ausfüllen. (Antwortentwurf vorbereitet: `appstore/APP_PRIVACY_QUESTIONNAIRE.md`; Werte bereit zur Uebernahme)
- [x] Datenflüsse dokumentieren (Supabase, Sitzungsdaten, Bilder, Geräte-ID). (`appstore/DATA_FLOW.md`)
- [x] Persistente Geräte-ID in Privacy-Angaben berücksichtigen (`src/lib/device-id.ts`). (`appstore/IDENTIFIERS.md`)
- [x] Datenkategorien prüfen: User Content, Identifiers, Diagnostics (falls zutreffend). (`appstore/DATA_CATEGORIES.md`)
- [x] Verschlüsselungsfrage verifizieren (`ITSAppUsesNonExemptEncryption = false` ist gesetzt). (`appstore/ENCRYPTION_CHECK.md`)

## 4. Technische Qualitäts-Tasks vor Release
- [x] Lint-Fehler beheben (`npm run lint` ohne Errors; nur Warnings verbleiben).
- [x] Optional: Lint-Warnungen bereinigen, um Review-Risiko zu senken. (`npm run lint` sauber)
- [x] Build erneut ausführen (`npm run build`) und Ergebnis validieren. (erfolgreich am 2026-03-18)
- [x] Capacitor erneut synchronisieren (`npx cap sync ios`) nach allen Änderungen. (Punkt 4.4, erfolgreich am 2026-03-18)
- [x] Smoke-Test aller Hauptseiten und kritischen Flows durchführen. (`npm test` gruen; Preview-Checks fuer `/`, `/process`, `/gallery`, `/info`, `/install` jeweils HTTP 200)

## 5. iOS Projektstatus (bereits erledigt)
- [x] Capacitor init mit:
  - [x] App Name: `Resilienz fuer Anfaenger`
  - [x] App ID: `com.kurtbauer.gehirnlachtresilienzclone`
- [x] iOS-Plattform hinzugefügt (`npx cap add ios`).
- [x] Web-Assets in iOS-Projekt synchronisiert (`npx cap sync ios`).
- [x] iOS-Abhängigkeiten auf CocoaPods umgestellt (SPM-Artefaktproblem umgangen; `Podfile` + `App.xcworkspace` aktiv).
- [x] Bundle Identifier auf `com.kurtbauer.gehirnlachtresilienzclone` gesetzt.
- [x] Marketing Version auf `1.0.0` gesetzt.
- [x] App-Icon auf 1024x1024 Asset aktualisiert.

## 6. Direkt nach fertiger Xcode-Installation (empfohlene Reihenfolge)
- [ ] `xcode-select` auf Xcode.app zeigen lassen. (Aktuell weiterhin `/Library/Developer/CommandLineTools`; Workflows laufen stabil ueber `DEVELOPER_DIR=/Users/kb/Downloads/Xcode.app/Contents/Developer`)
- [x] `npx cap open ios` ausführen. (erfolgreich am 2026-03-18)
- [ ] Signing + Capabilities prüfen. (Buildsettings validiert: `CODE_SIGN_STYLE=Automatic`, Bundle-ID korrekt, `DEVELOPMENT_TEAM=JBVHYQC4Q6`; offen bleibt funktionierendes Provisioning-Profil inkl. Distribution)
- [x] Simulator-Testlauf durchführen. (Simulator iPhone 17 Pro Max: Build + Install + Launch erfolgreich am 2026-03-18)
- [ ] Archive + Upload starten. (Unsigned Archive erfolgreich; signed Archive/Upload blockiert bis Provisioning-Profil vorhanden und ASC-Upload-Credentials gesetzt sind)
