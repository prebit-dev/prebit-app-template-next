import { PrebitPartnerClient } from "@prebit/sdk";

// Reads the four env vars every Prebit app needs. See .env.example.
export const PREBIT_BASE_URL = process.env.PREBIT_BASE_URL ?? "http://localhost:3000";
export const PREBIT_CLIENT_ID = process.env.PREBIT_CLIENT_ID ?? "";
export const PREBIT_CLIENT_SECRET = process.env.PREBIT_CLIENT_SECRET ?? "";
export const PREBIT_REDIRECT_URI = process.env.PREBIT_REDIRECT_URI ?? "http://localhost:3001/api/oauth/callback";

/** One client per access token — access tokens are short-lived (1h for offline mode), so build a fresh client per request rather than holding a singleton. */
export function getPrebitClient(accessToken: string): PrebitPartnerClient {
  return new PrebitPartnerClient({ baseUrl: PREBIT_BASE_URL, accessToken });
}
