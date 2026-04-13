# Identifier Disclosure

Source:
- `src/lib/device-id.ts`

Behavior:
- Generates UUID (`crypto.randomUUID()`) once.
- Persists UUID in `localStorage` under key `device_id`.
- UUID is sent as `user_id` in session records to Supabase.

App Store Privacy mapping:
- Category: Identifiers
- Linked to user/device: Yes (app-scoped persistent ID)
- Purpose: App functionality (session continuity)
