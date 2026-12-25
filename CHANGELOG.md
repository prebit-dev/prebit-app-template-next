# Changelog

## [Unreleased]

### Changed

- `@prebit/sdk` 0.2.0. Version 0.1.0 called addresses that don't exist, so
  every request to a store failed. In an app made before this, run
  `npm install @prebit/sdk@latest`.
- Webhooks are checked with the app's client secret, which is what Prebit signs
  them with. `PREBIT_WEBHOOK_SECRET` is gone.
- `prebit.app.toml` has `webhook_url`, which review needs.

## [0.1.0] — 2026-07-23

### Added

- OAuth install flow (`/api/oauth/start`, `/api/oauth/callback`).
- Webhook receiver with HMAC verification (`/api/webhooks`).
- `lib/prebit.ts`, `.env.example`, `prebit.app.toml` with SDK/CLI/runtime
  compatibility pins.
