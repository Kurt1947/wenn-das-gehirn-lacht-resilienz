# Clone Backend Status

Status: kostenfrei von der Mutter-App getrennt und auf eigenes Supabase-Projekt umgestellt

Projekt:
- `/Users/kb/Projects/wenn-das-gehirn-lacht-resilienz-clone`

App-Ziel:
- `Resilienz fuer Anfaenger`

Was bereits getrennt ist:
- eigener Projektordner
- eigene lokale Git-Basis
- eigene Bundle-ID `com.kurtbauer.gehirnlachtresilienzclone`
- eigene Backup-Skripte und eigene Backup-Dateien
- keine produktiven `.env`-Zugangsdaten der Mutter-App mehr im Clone

Aktueller Backend-Status:
- Eigenes Supabase-Projekt fuer den Clone angelegt: `resilienz-fuer-anfaenger`
- Projekt-Ref: `szqkkossavgepeugfuye`
- Region: `eu-central-1`
- Die lokale `.env` des Clone zeigt jetzt auf dieses eigene Projekt.
- Die vorhandenen Datenbank-Migrationen wurden auf das neue Projekt uebertragen.
- Die Bildfunktion braucht weiterhin eigene Secrets, bevor sie produktiv Bilder erzeugen kann.

Noch offen:
1. Edge Function `generate-image` deployen.
2. Secret `OPENAI_API_KEY` im neuen Supabase-Projekt setzen.
3. Danach Bildgenerierung wieder aktivieren.
4. Falls gewuenscht, den App-Namen spaeter ebenfalls auf `Resilienz fuer Anfaenger` anpassen.
