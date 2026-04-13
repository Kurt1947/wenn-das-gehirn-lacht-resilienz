#!/bin/zsh
set -euo pipefail

timestamp="$(date '+%Y-%m-%d_%H-%M-%S')"
project_root="/Users/kb/Projects/wenn-das-gehirn-lacht-resilienz-clone"
backup_dir="/Users/kb/Desktop/Backups/manual_now"
archive_path="${backup_dir}/wenn-das-gehirn-lacht-resilienz-clone_manual_${timestamp}.tar.gz"
pause_note_path="${backup_dir}/WENN_DAS_GEHIRN_LACHT_RESILIENZ_CLONE_NOTIZ_${timestamp}.md"
latest_readme="/Users/kb/Desktop/Backups/LATEST_BACKUP_README_WDGL_RESILIENZ_CLONE.md"
latest_link="/Users/kb/Desktop/Backups/latest-wenn-das-gehirn-lacht-resilienz-clone.tar.gz"

mkdir -p "${backup_dir}"

tar \
  --exclude='./node_modules' \
  --exclude='./ios/build' \
  --exclude='./dist' \
  -czf "${archive_path}" \
  -C "/Users/kb/Projects" \
  "wenn-das-gehirn-lacht-resilienz-clone"

cat > "${pause_note_path}" <<EOF
Stand: $(date '+%d.%m.%Y, %H:%M')

Projekt:
/Users/kb/Projects/wenn-das-gehirn-lacht-resilienz-clone

Letzte gesicherte Datei:
${archive_path}

Morgen hier wieder einsteigen:
1. In App Store Connect die App \`Wenn das Gehirn lacht Neu\` öffnen.
2. Prüfen, ob der Clone die Bundle-ID \`com.kurtbauer.gehirnlachtresilienzclone\` hat.
3. In \`iOS-App Version 1.0\` die fehlenden iPhone-Screenshots hochladen.
4. Danach prüfen, welche restlichen Pflichtfelder vor \`Zur Prüfung hinzufügen\` noch fehlen.

Wichtig:
- Das ist der richtige Clone: \`com.kurtbauer.gehirnlachtresilienzclone\`
- Die alte entfernte App mit \`com.kurtbauer.wenndasgehirnlacht\` nicht mehr verwenden.
- Der Build \`1.0.0 (1)\` ist bereits hochgeladen und der Version \`1.0\` zugeordnet.
EOF

ln -sfn "${archive_path}" "${latest_link}"

cat > "${latest_readme}" <<EOF
# Latest Backup

Aktuell wichtigste manuelle Sicherung fuer den Clone \`Wenn das Gehirn lacht\`:

- Datei:
  \`${archive_path}\`

- Projektquelle:
  \`${project_root}\`

- Erstellt am:
  \`$(date '+%Y-%m-%d %H:%M:%S')\`

- Morgen-Notiz:
  \`${pause_note_path}\`

## Wie ich sie kuenftig sofort wiederfinde

Ich schaue zuerst hier:

- \`/Users/kb/Desktop/Backups/LATEST_BACKUP_README_WDGL_RESILIENZ_CLONE.md\`
- \`/Users/kb/Desktop/Backups/latest-wenn-das-gehirn-lacht-resilienz-clone.tar.gz\`

## Wiedereinstieg

1. In App Store Connect die App \`Wenn das Gehirn lacht Neu\` oeffnen.
2. In \`iOS-App Version 1.0\` die fehlenden iPhone-Screenshots hochladen.
3. Danach die restlichen Pflichtfelder vor \`Zur Pruefung hinzufuegen\` abschliessen.

## Wiederherstellen

\`\`\`sh
mkdir -p ~/Desktop/_restore_wenn_das_gehirn_lacht_resilienz_clone
tar -xzf "${archive_path}" -C ~/Desktop/_restore_wenn_das_gehirn_lacht_resilienz_clone
\`\`\`
EOF

echo "ARCHIVE=${archive_path}"
echo "NOTE=${pause_note_path}"
echo "README=${latest_readme}"
