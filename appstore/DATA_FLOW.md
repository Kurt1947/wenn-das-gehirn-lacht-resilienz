# Data Flow Documentation

## Client-side collection
- User inputs text and slider values during process steps.
- App generates a local device ID in localStorage (`src/lib/device-id.ts`).

## Backend interactions
- Supabase Edge Function `generate-image` receives prompt payload and returns image URL.
- Supabase table `sessions` stores session data, image URLs, affirmation text, timestamps, and device ID reference.

## Stored entities
- Session content: slider values, free text, generated image URLs, timestamps.
- Device identifier: app-scoped UUID stored locally and written as `user_id` in session rows.

## Display and export
- Session history is rendered in gallery views.
- Users can copy affirmation text and download/print generated images.
