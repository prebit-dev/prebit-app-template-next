# prebit-app-template-next

The official Next.js starter for Prebit Partner API apps. Comes with a real
OAuth install flow and a real webhook receiver — not placeholders.

## Get it via `prebit create`

```
prebit create my-app
cd my-app && npm install
cp .env.example .env.local
```

(Or clone this repo directly if you're not using the CLI.)

## What's wired up

- **`app/api/oauth/start/route.ts`** — begins the install flow: generates a
  PKCE pair, stashes the verifier in a short-lived cookie, redirects to
  Prebit's consent screen.
- **`app/api/oauth/callback/route.ts`** — receives the authorization code,
  exchanges it for tokens, makes one real `GET /store` call to prove the
  round-trip worked. **Has a `TODO`**: this template has no database, so it
  doesn't persist tokens anywhere — that's the one thing only your app can
  decide (which DB, what schema).
- **`app/api/webhooks/route.ts`** — verifies the HMAC signature on every
  inbound delivery before trusting the body. **Has a `TODO`**: uses one
  `PREBIT_WEBHOOK_SECRET` env var for this demo; a real multi-merchant app
  looks up each installation's own secret from its database instead.
- **`lib/prebit.ts`** — a one-line `getPrebitClient(accessToken)` helper.
- **`prebit.app.toml`** — a minimal manifest, including `[compatibility]`
  `sdk`/`cli` version pins so this template, `@prebit/sdk`, and `prebit-cli`
  don't silently drift apart.

## Running it locally

```
npm run dev            # starts on :3001 (see package.json — pick a port
                        # that doesn't collide with new-frontend's own :3000)
prebit dev              # in another terminal, from this same directory —
                        # opens a tunnel and prints the redirect_uri/
                        # webhookEndpointUrl to register
```

Register the printed tunnel URLs on your `PartnerApp` in the Developer
Portal, then visit `/` and click "Install this app on a store."

## Full walkthrough

See [`prebit-docs`](../prebit-docs)'s Getting Started and OAuth tutorial —
this template is what that walkthrough is written against.
