#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'USAGE'
Verwendung:
  ./scripts/new-project.sh <projekt-name> [ziel-ordner]

Beispiele:
  ./scripts/new-project.sh neues-projekt
  ./scripts/new-project.sh stress-app ~/Desktop
USAGE
}

if [[ "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  usage
  exit 0
fi

PROJECT_NAME="${1:-}"
TARGET_ROOT="${2:-$HOME/Desktop}"

if [[ -z "$PROJECT_NAME" ]]; then
  echo "Fehler: Bitte einen Projekt-Namen angeben."
  usage
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMPLATE_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
DEST_DIR="$TARGET_ROOT/$PROJECT_NAME"

if [[ -e "$DEST_DIR" ]]; then
  echo "Fehler: Ziel existiert bereits: $DEST_DIR"
  exit 1
fi

mkdir -p "$TARGET_ROOT"

if command -v rsync >/dev/null 2>&1; then
  rsync -a \
    --exclude='.git' \
    --exclude='.env' \
    --exclude='node_modules' \
    --exclude='dist' \
    --exclude='build' \
    --exclude='backups' \
    --exclude='ios/DerivedData' \
    --exclude='ios/DerivedData_backup_*' \
    --exclude='ios/build' \
    --exclude='ios/App/Pods' \
    "$TEMPLATE_DIR/" "$DEST_DIR/"
else
  cp -R "$TEMPLATE_DIR" "$DEST_DIR"
  rm -rf \
    "$DEST_DIR/.git" \
    "$DEST_DIR/.env" \
    "$DEST_DIR/node_modules" \
    "$DEST_DIR/dist" \
    "$DEST_DIR/build" \
    "$DEST_DIR/backups" \
    "$DEST_DIR/ios/DerivedData" \
    "$DEST_DIR/ios/build" \
    "$DEST_DIR/ios/App/Pods" || true
  rm -rf "$DEST_DIR"/ios/DerivedData_backup_* || true
fi

# Eigener Backup-Ordner für das neue Projekt
mkdir -p "$DEST_DIR/backups"

cat <<EOF_MSG
Neues Projekt erstellt:
  $DEST_DIR

Öffnen in VS Code:
  code "$DEST_DIR"
EOF_MSG
