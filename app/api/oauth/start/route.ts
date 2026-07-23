import { NextRequest, NextResponse } from "next/server";
import { generatePkcePair, buildAuthorizationUrl } from "@prebit/sdk";
import { PREBIT_BASE_URL, PREBIT_CLIENT_ID, PREBIT_REDIRECT_URI } from "@/lib/prebit";

// GET /api/oauth/start?store_id=... — begin the install/consent flow.
// Generates a fresh PKCE pair + CSRF state, stashes the verifier in a
// short-lived httpOnly cookie (5 min — matches Prebit's own authorization-
// code TTL), and redirects the merchant's browser to Prebit's consent
// screen. The scopes requested here are capped server-side to whatever
// your PartnerApp actually declared at registration — asking for more here
// doesn't grant more.
const SCOPES = ["read_products", "write_products", "read_orders"];

export async function GET(req: NextRequest) {
  const { codeVerifier, codeChallenge } = generatePkcePair();
  const state = crypto.randomUUID();

  const authorizeUrl = buildAuthorizationUrl({
    baseUrl: PREBIT_BASE_URL,
    clientId: PREBIT_CLIENT_ID,
    redirectUri: PREBIT_REDIRECT_URI,
    scopes: SCOPES,
    codeChallenge,
    state,
  });

  const res = NextResponse.redirect(authorizeUrl);
  res.cookies.set("prebit_oauth_state", JSON.stringify({ state, codeVerifier }), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 5 * 60,
    path: "/",
  });
  return res;
}
