#!/bin/zsh
set -euo pipefail

PROJECT_DIR="/Users/kb/Projects/wenn-das-gehirn-lacht-resilienz-clone"
RUNNER_DIR="$HOME/Library/Application Support/com.kb.wdglresilienz.dailybackup"
RUNNER_TARGET="$RUNNER_DIR/daily_backup_18_runner.sh"
LAUNCH_AGENTS_DIR="$HOME/Library/LaunchAgents"
LOG_DIR="$HOME/Library/Logs"
AGENT_LOG="$LOG_DIR/com.kb.wdglresilienz.dailybackup.log"
PLIST_TARGET="$LAUNCH_AGENTS_DIR/com.kb.wdglresilienz.dailybackup.plist"
LABEL="com.kb.wdglresilienz.dailybackup"

mkdir -p "$LAUNCH_AGENTS_DIR"
mkdir -p "$RUNNER_DIR"
mkdir -p "$LOG_DIR"
cp "$PROJECT_DIR/scripts/daily_backup_18.sh" "$RUNNER_TARGET"
chmod +x "$RUNNER_TARGET"

cat > "$PLIST_TARGET" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>$LABEL</string>

  <key>ProgramArguments</key>
  <array>
    <string>/bin/zsh</string>
    <string>$RUNNER_TARGET</string>
  </array>

  <key>RunAtLoad</key>
  <false/>

  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key>
    <integer>18</integer>
    <key>Minute</key>
    <integer>0</integer>
  </dict>

  <key>StandardOutPath</key>
  <string>$AGENT_LOG</string>

  <key>StandardErrorPath</key>
  <string>$AGENT_LOG</string>
</dict>
</plist>
PLIST

launchctl bootout "gui/$(id -u)/$LABEL" >/dev/null 2>&1 || true
launchctl bootstrap "gui/$(id -u)" "$PLIST_TARGET"
launchctl enable "gui/$(id -u)/$LABEL"
launchctl kickstart -k "gui/$(id -u)/$LABEL" >/dev/null 2>&1 || true

printf 'LaunchAgent installiert: %s\n' "$PLIST_TARGET"
