# Apple Upload Status

Stand: 2026-03-26

## Im Projekt bereits vorbereitet
- App-Name in iOS: `Resilienz fuer Anfaenger`
- Bundle ID: `com.kurtbauer.gehirnlachtresilienzclone`
- Team ID im Xcode-Projekt: `JBVHYQC4Q6`
- Version: `1.0.0`
- Build: `1`
- Export-Compliance gesetzt: `ITSAppUsesNonExemptEncryption = false`
- App-Icon-Set vorhanden: `ios/App/App/Assets.xcassets/AppIcon.appiconset`
- Store-Texte, Datenschutz- und Support-Inhalte liegen unter `appstore/`
- Archive-Script nutzt jetzt Workspace und `-allowProvisioningUpdates`
- Signing ist im Xcode-Projekt auf `Automatic` mit Team `JBVHYQC4Q6` gesetzt
- `ProvisioningStyle` im Xcode-Projekt ist auf `Automatic` gesetzt
- Support-Kontakt in `appstore/support.md` und `appstore/privacy-policy.md` ist auf `kurt-bauer@gmx.at` gesetzt
- App-Review-Notes liegen vor in `appstore/APP_REVIEW_NOTES.md`
- Simulator-Build fuer `iPhone 17 Pro` ist erfolgreich
- Erster lokaler Store-Screenshot liegt vor in `appstore/screenshots/iphone-17-pro-01.png`
- Auf diesem Mac ist ein gueltiges `Apple Distribution` Zertifikat vorhanden
- Hosting-faehige Seiten fuer App Store URLs liegen unter `public/privacy.html` und `public/support.html`

## Beim lokalen Archiv-Test festgestellt
Archiv-Befehl:

```sh
./scripts/ios_archive.sh
```

Aktueller Blocker:

```text
Communication with Apple failed: Your team has no devices from which to generate a provisioning profile.
No profiles for 'com.kurtbauer.gehirnlachtresilienzclone' were found
```

Das bedeutet:
- Xcode konnte ueber den aktuell angemeldeten Apple-Developer-Zugang kein Profil fuer diese Bundle-ID erzeugen.
- Fuer die Bundle-ID ist auf diesem Mac noch kein passendes Provisioning fuer das Projekt verfuegbar.
- Ohne gueltige Signierung kann noch kein uploadfaehiges Archive erzeugt werden.
- Lokaler Check am 2026-03-26: Es ist aktuell kein `.mobileprovision` Profil auf diesem Mac installiert.
- Ein Test mit `Apple Distribution` als manueller Release-Identity fuehrte nur zu einem Signing-Konflikt mit `Automatic Signing`; daher wurde diese Aenderung nicht beibehalten.

## Jetzt noch noetig
1. In Apple Developer pruefen, dass `com.kurtbauer.gehirnlachtresilienzclone` als App ID existiert.
2. In Xcode bei `Signing & Capabilities` fuer das Target `App` das Team `JBVHYQC4Q6` aktiv lassen.
3. Falls Xcode nicht automatisch ein Profil ziehen kann:
   - Apple Distribution Certificate installieren oder erneuern
   - App ID `com.kurtbauer.gehirnlachtresilienzclone` in Apple Developer anlegen oder pruefen
   - passendes Distribution Provisioning Profile fuer `com.kurtbauer.gehirnlachtresilienzclone` erstellen
   - das Profil lokal auf diesem Mac installieren
4. Danach erneut archivieren:

```sh
./scripts/ios_archive.sh
```

5. Das erzeugte Archive in Xcode Organizer validieren und zu App Store Connect hochladen.
6. In App Store Connect noch manuell abschliessen:
   - Privacy Policy URL eintragen
   - Support URL eintragen
   - Screenshots hochladen
   - App Privacy Questionnaire bestaetigen
   - AI/Generated Content Hinweise in Review Notes eintragen

## Offene manuelle Inhalte ausserhalb des Repos
- `appstore/PRIVACY_POLICY_URL.md` enthaelt noch die finale Produktions-Domain
- `appstore/SUPPORT_URL.md` enthaelt noch die finale Produktions-Domain
- Screenshots muessen aus Simulator oder Geraet erstellt und in App Store Connect hochgeladen werden
