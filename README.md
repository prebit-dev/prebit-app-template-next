# Prebit app starter

This Next.js starter includes an OAuth install flow and a webhook receiver for Prebit Partner API apps.

## Setup

```sh
npx create-prebit-app my-app
cd my-app
npm install
cp .env.example .env.local
```

In the [Developer Portal](https://admin.prebit.in/developers), register an app and copy its client ID and secret into `PREBIT_CLIENT_ID` and `PREBIT_CLIENT_SECRET` in `.env.local`. Set `PREBIT_BASE_URL` to your Prebit server and set `PREBIT_REDIRECT_URI` to the exact callback URL registered for the app. Configure `PREBIT_WEBHOOK_SECRET` for signature verification. The example app listens on port 3001.

```sh
npm run dev
```

For an externally reachable callback and webhook URL, run `prebit dev` in another terminal and register the displayed URLs in the Developer Portal. Visit the app's home page to start installation.

The callback demonstrates token exchange and a store request; it does not persist tokens. A production app must store installation tokens securely and look up the correct webhook secret for each installation. See the [SDK documentation](https://docs.prebit.in/docs/sdk) for API details.
