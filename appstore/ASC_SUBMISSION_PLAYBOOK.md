# App Store Connect Playbook (Copy-Paste)

## 1) App anlegen
- Name: `Resilienz fuer Anfaenger`
- Plattform: `iOS`
- Bundle ID: `com.kurtbauer.gehirnlachtresilienzclone`
- Primary Language: `German (de-DE)`
- SKU: `GEHIRN-LACHT-IOS-001`

## 2) App Information
- Primary Category: `Gesundheit und Fitness`
- Secondary Category: `Lifestyle`
- Age Rating: `12+`

## 3) Metadata (de-DE)
- Subtitle:
`Mentales Training fuer Motivation`

- Promotional Text (Werbetext):
`Entdecke mentale Klarheit neu: Gefuehrte Uebungen, Visualisierung und staerkende Affirmationen helfen dir, Stress in Fokus, Motivation und Lebensfreude zu verwandeln.`

- Keywords:
`mentaltraining,visualisierung,motivation,selbsthilfe,affirmation,achtsamkeit,gehirn,belohnungssystem`

- Description:
`Resilienz fuer Anfaenger begleitet dich durch einen gefuehrten Prozess aus Selbstwahrnehmung, Visualisierung und staerkenden Affirmationen. Die App unterstuetzt dich dabei, belastende Muster zu erkennen und in hilfreiche innere Zustaende zu verwandeln - fuer mehr Ruhe, Fokus und Motivation im Alltag.

Du kannst individuelle Sitzungen erstellen, mit gezielten Impulsen arbeiten und deine Ergebnisse in einer persoenlichen Galerie speichern. So baust du Schritt fuer Schritt ein eigenes Set an mentalen Ankern auf, das dich in herausfordernden Momenten stabilisiert und staerkt.

Ob morgens zum Start in den Tag, vor wichtigen Aufgaben oder zum Abschalten am Abend: Resilienz fuer Anfaenger hilft dir, deinen mentalen Zustand bewusst zu gestalten und dein Wohlbefinden langfristig zu foerdern.`

- Copyright:
`2026 Kurt Bauer`

## 4) URLs
- Privacy Policy URL:
`https://YOUR-DOMAIN/privacy.html`

- Support URL:
`https://YOUR-DOMAIN/support.html`

Hinweis: Inhalte dafuer liegen bereits vor in `appstore/privacy-policy.md` und `appstore/support.md`.
Hosting-faehige Seiten liegen bereits unter `public/privacy.html` und `public/support.html`.
Support-Kontakt im Dokument:
`kurt-bauer@gmx.at`

## 5) App Privacy (Questionnaire)
- Data Linked to User:
  - `User Content` (Text-Eingaben, generierte Bilder, Session-Eintraege)
  - `Identifiers` (persistente app-spezifische Device-ID)
- Purpose:
  - `App Functionality`
  - `Product Personalization`
- Tracking:
  - `No` (kein Third-Party-Tracking-SDK im iOS-Paket gefunden)

## 6) AI / Generated Content Declaration
- Diese App erzeugt nutzerspezifische Bilder basierend auf Prompts und emotionalen Eingaben.
- User-generierte Texte und Bild-Ergebnisse werden fuer Galerie/Verlauf gespeichert.
- In Review Notes kurz erwaehnen: Moderation/Safe Prompt Handling ist vorhanden.

Vorbereiteter Entwurf:
- `appstore/APP_REVIEW_NOTES.md`

## 7) Export Compliance
- Antwort fuer Verschluesselung: `No` fuer non-exempt encryption declaration.
- Projektseitig gesetzt: `ITSAppUsesNonExemptEncryption = false` in `ios/App/App/Info.plist`.

## 8) Screenshots hochladen
Empfohlene Sets:
- 6.9" iPhone Display
- 6.5" iPhone Display (fallback je nach ASC-Anforderung)

Empfohlene Motive:
- Start / Welcome
- Process sliders
- Generated image result
- Gallery overview
- Session detail / info

## 9) Build auswaehlen und Release vorbereiten
- In App Store Connect unter der Version den hochgeladenen Build auswaehlen.
- Release Notes eintragen, z. B.:
`Erstveroeffentlichung von Resilienz fuer Anfaenger mit gefuehrten Uebungen, Visualisierung und persoenlicher Galerie.`
- Save -> Submit for Review.

## 10) Letzter technischer Blocker (vor Upload)
Noch notwendig in Apple Developer/Xcode:
- Apple Distribution Zertifikat
- App Store Connect Provisioning Profile fuer `com.kurtbauer.gehirnlachtresilienzclone`

Erst dann ist ein signiertes Release-Archive/Upload moeglich.
