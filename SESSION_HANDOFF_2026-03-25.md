# Session Handoff 2026-03-25

## Stand heute
- Projekt wurde als Clone nach `/Users/kb/Projects/wenn-das-gehirn-lacht-resilienz-clone` kopiert.
- Am alten Ort liegt ein Symlink zur neuen Projektposition.
- Das taegliche 18:00-Backup ist als LaunchAgent eingerichtet und auf dem neuen Pfad erfolgreich getestet.
- Apple-Upload-Unterlagen wurden weiter vorbereitet.
- Das echte iOS-Archive fuer App Store Upload ist weiterhin durch Provisioning blockiert.
- Ein erster echter iPhone-Simulator-Screenshot liegt vor:
  - `appstore/screenshots/iphone-17-pro-01.png`
- Vier unpassende Browser-Preview-Bilder wurden wieder geloescht.
- Der Ordner mit Comic-Originalen wurde gefunden:
  - `/Users/kb/mra projekt/Wenn das Gehirnlacht.Info/Jugendapp Comic`

## Wichtige Erkenntnisse
- Die App fuer Apple ist `Resilienz fuer Anfaenger`.
- Bundle-ID: `com.kurtbauer.gehirnlachtresilienzclone`
- Team-ID: `JBVHYQC4Q6`
- Simulator-Build fuer `iPhone 17 Pro` funktioniert.
- Das Release-Archive scheitert aktuell an:
  - `No profiles for 'com.kurtbauer.gehirnlachtresilienzclone' were found`

## Was morgen als Erstes sinnvoll ist
1. Apple Developer/Xcode Provisioning-Zertifikat-Profil-Thema loesen.
2. Danach `./scripts/ios_archive.sh` erneut ausfuehren.
3. Falls das Archive klappt: Upload/Organizer/App Store Connect.
4. Parallel oder danach:
   - echte passende App-Screenshots im Simulator erzeugen
   - sich an den Originalmotiven aus `Jugendapp Comic` orientieren

## Relevante Dateien
- `appstore/APPLE_UPLOAD_STATUS.md`
- `appstore/ASC_SUBMISSION_PLAYBOOK.md`
- `appstore/APP_REVIEW_NOTES.md`
- `appstore/SCREENSHOTS.md`
- `scripts/daily_backup_18.sh`
- `scripts/install_daily_backup_launchagent.sh`
- `backups/README.md`

## Persoenlicher Kontext fuer morgen
- Die App ist dem Nutzer sehr wichtig.
- Der Nutzer ist stolz auf die Arbeit und moechte sorgfaeltig weitergehen.
- Bei Screenshots nur echte App-Bilder verwenden, keine unpassenden Browser-Previews.
