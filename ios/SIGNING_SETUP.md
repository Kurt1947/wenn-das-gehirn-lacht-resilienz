# Signing Setup (Manual Account Step)

Status:
- `CODE_SIGN_STYLE = Automatic` ist im Projekt gesetzt.
- `PRODUCT_BUNDLE_IDENTIFIER = com.kurtbauer.gehirnlachtresilienzclone` ist gesetzt.
- `DEVELOPMENT_TEAM = JBVHYQC4Q6` ist gesetzt.
- Blocker aktuell: Es gibt lokal kein Provisioning-Profil und kein Apple-Distribution-Zertifikat.

## Schritte in Xcode (einmalig)
1. `ios/App/App.xcworkspace` in Xcode oeffnen.
2. Target `App` -> `Signing & Capabilities`.
3. `Automatically manage signing` aktiv lassen.
4. Unter `Team` dein Apple Developer Team auswaehlen (`JBVHYQC4Q6`).
5. Sicherstellen, dass `Bundle Identifier` `com.kurtbauer.gehirnlachtresilienzclone` ist.
6. Unter `Xcode -> Settings -> Accounts` mit deiner Apple-ID anmelden und `Manage Certificates...` oeffnen.
7. Falls nicht vorhanden: `Apple Distribution` Zertifikat erstellen.

## Distribution-Profil (App Store) erstellen
1. Apple Developer Portal oeffnen: Certificates, Identifiers & Profiles.
2. Identifier `com.kurtbauer.gehirnlachtresilienzclone` als `App ID` anlegen oder bestaetigen.
3. Unter `Profiles` ein neues Profil vom Typ `App Store Connect` erstellen.
4. App ID `com.kurtbauer.gehirnlachtresilienzclone` waehlen.
5. Das `Apple Distribution` Zertifikat waehlen.
6. Profil herunterladen und doppelklicken (import in Xcode).

## Danach: signiertes Archive testen
```sh
DEVELOPER_DIR=/Users/kb/Downloads/Xcode.app/Contents/Developer \
xcodebuild -workspace ios/App/App.xcworkspace \
  -scheme App \
  -configuration Release \
  -destination "generic/platform=iOS" \
  -archivePath ios/build/App.xcarchive \
  -allowProvisioningUpdates archive
```

## CLI-Check danach
```sh
DEVELOPER_DIR=/Users/kb/Downloads/Xcode.app/Contents/Developer \
xcodebuild -showBuildSettings \
  -workspace ios/App/App.xcworkspace \
  -scheme App \
  | rg "DEVELOPMENT_TEAM|PRODUCT_BUNDLE_IDENTIFIER|CODE_SIGN_STYLE"
```
