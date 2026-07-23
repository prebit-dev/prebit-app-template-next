import { NextRequest, NextResponse } from "next/server";
import { exchangeAuthorizationCode } from "@prebit/sdk";
import { PREBIT_BASE_URL, PREBIT_CLIENT_ID, PREBIT_CLIENT_SECRET, PREBIT_REDIRECT_URI, getPrebitClient } from "@/lib/prebit";

// GET /api/oauth/callback?code=...&state=... — where Prebit redirects the
// merchant's browser after they approve the install (see /api/oauth/start).
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const stateCookie = req.cookies.get("prebit_oauth_state")?.value;

  if (!code || !state || !stateCookie) {
    return NextResponse.json({ error: "Missing code/state, or the OAuth state cookie expired (5 min TTL)." }, { status: 400 });
  }

  let stored: { state: string; codeVerifier: string };
  try {
    stored = JSON.parse(stateCookie);
  } catch {
    return NextResponse.json({ error: "Malformed OAuth state cookie." }, { status: 400 });
  }
  if (stored.state !== state) {
    return NextResponse.json({ error: "State mismatch — possible CSRF, or a stale/replayed callback." }, { status: 400 });
  }

  const tokens = await exchangeAuthorizationCode({
    baseUrl: PREBIT_BASE_URL,
    code,
    codeVerifier: stored.codeVerifier,
    redirectUri: PREBIT_REDIRECT_URI,
    clientId: PREBIT_CLIENT_ID,
    clientSecret: PREBIT_CLIENT_SECRET,
  });

  // TODO (real app): persist `tokens` (access_token, refresh_token,
  // expires_in, scope, mode) in YOUR OWN database, keyed by the
  // installation this represents — this template has no database, so it
  // proves the round-trip worked by making one real API call right here
  // instead of pretending to store anything. Replace this block with a
  // real write to your own storage.
  const client = getPrebitClient(tokens.access_token);
  const { store } = await client.getStore();

  const res = NextResponse.json({
    ok: true,
    message: `Installed on ${store.name}. Replace the TODO in app/api/oauth/callback/route.ts with real persistence.`,
    store,
    tokens, // shown here only because this is a template with no database — never return raw tokens to a browser in a real app
  });
  res.cookies.delete("prebit_oauth_state");
  return res;
}
