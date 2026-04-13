# Upload Checklist

Stand: 2026-03-26

## Lokal bereits erledigt
- App-Name, Bundle ID und Team sind im Projekt gesetzt.
- `Apple Distribution` Zertifikat ist auf diesem Mac vorhanden.
- `ITSAppUsesNonExemptEncryption = false` ist gesetzt.
- Support- und Datenschutz-Inhalte liegen als Markdown vor.
- Hosting-faehige Seiten liegen unter `public/privacy.html` und `public/support.html`.
- Ein erster Screenshot liegt unter `appstore/screenshots/iphone-17-pro-01.png`.

## Lokal geprueft
- `./scripts/ios_archive.sh` startet korrekt.
- Aktuell sind auf diesem Mac keine installierten `.mobileprovision` Profile vorhanden.
- Deshalb kann noch kein uploadfaehiges iOS-Archive erzeugt werden.

## In Apple Developer noch noetig
1. Pruefen, dass die App ID `com.kurtbauer.gehirnlachtresilienzclone` existiert.
2. Ein passendes App Store Distribution Provisioning Profile fuer `com.kurtbauer.gehirnlachtresilienzclone` erstellen.
3. Das Profil auf diesem Mac installieren.

## Danach lokal
1. `./scripts/ios_archive.sh` erneut ausfuehren.
2. Das Archive in Xcode Organizer validieren.
3. Den Build nach App Store Connect hochladen.

## In App Store Connect noch noetig
1. Privacy Policy URL eintragen.
2. Support URL eintragen.
3. Vollstaendige Screenshots hochladen.
4. App Privacy Questionnaire bestaetigen.
5. Review Notes mit AI-/Generated-Content-Hinweis eintragen.
6. Metadaten und Altersfreigabe pruefen.
7. Build auswaehlen und `Submit for Review`.
