# Physical iPhone Test Checklist

Use this after signing is configured and an iPhone is connected.

## Build + install
```sh
DEVELOPER_DIR=/Users/kb/Downloads/Xcode.app/Contents/Developer \
npx cap run ios
```

## Functional checks
- App launches without blank screen.
- Start flow works from landing page.
- Image generation in `Momentbild` and `Kraftort` works over network.
- Gallery create/read/delete/favorite works.
- Clipboard copy in gallery works.
- Orientation and safe-area behavior look correct.

## Lifecycle checks
- Background app and return (state is stable).
- Offline mode behavior is graceful.
- App relaunch preserves expected local/session data.
