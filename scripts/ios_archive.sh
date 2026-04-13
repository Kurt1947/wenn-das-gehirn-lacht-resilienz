#!/usr/bin/env bash
set -euo pipefail

export DEVELOPER_DIR=${DEVELOPER_DIR:-/Users/kb/Downloads/Xcode.app/Contents/Developer}

xcodebuild \
  -workspace ios/App/App.xcworkspace \
  -scheme App \
  -configuration Release \
  -destination 'generic/platform=iOS' \
  -allowProvisioningUpdates \
  -archivePath ios/build/App.xcarchive \
  archive
