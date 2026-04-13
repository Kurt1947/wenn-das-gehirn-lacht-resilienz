#!/bin/zsh
set -euo pipefail

PROJECT_DIR="/Users/kb/Projects/wenn-das-gehirn-lacht-resilienz-clone"
BACKUP_ROOT="$PROJECT_DIR/backups"
DATE_DIR="$BACKUP_ROOT/$(date +%Y-%m-%d)"
STAMP="$(date +%H-%M-%S)"
SNAPSHOT_DIR="$DATE_DIR/project-full-$STAMP"
LOG_FILE="$BACKUP_ROOT/backup.log"
LOCK_DIR="$BACKUP_ROOT/.backup.lock"
MANIFEST="$DATE_DIR/manifest-$STAMP.txt"

mkdir -p "$DATE_DIR"

if ! mkdir "$LOCK_DIR" 2>/dev/null; then
  printf '%s | backup uebersprungen: anderer Lauf aktiv\n' "$(date '+%Y-%m-%d %H:%M:%S %Z')" >> "$LOG_FILE"
  exit 0
fi

cleanup() {
  rmdir "$LOCK_DIR" 2>/dev/null || true
}
trap cleanup EXIT

cd "$PROJECT_DIR"

# Vollbackup als Verzeichnis-Snapshot. Das ist fuer den taeglichen
# Hintergrundlauf auf macOS robuster als ein Live-tar aus einem LaunchAgent.
mkdir -p "$SNAPSHOT_DIR"
rsync -a \
  --delete \
  --exclude '/backups/' \
  ./ "$SNAPSHOT_DIR"/

find . \
  -path './backups' -prune -o \
  -type f -print | LC_ALL=C sort > "$MANIFEST"

printf '%s | backup erstellt: %s | manifest: %s\n' \
  "$(date '+%Y-%m-%d %H:%M:%S %Z')" \
  "$SNAPSHOT_DIR" \
  "$MANIFEST" >> "$LOG_FILE"
