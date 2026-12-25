import { NextRequest, NextResponse } from "next/server";
import { verifyPrebitWebhookSignature } from "@prebit/sdk";
import { PREBIT_CLIENT_SECRET } from "@/lib/prebit";

// POST /api/webhooks — put this address in `webhook_url` in prebit.app.toml
// (a tunnel's address while developing, see `prebit dev`). Every store that
// installs your app sends its events here, signed with your app's client
// secret, so one route serves them all. `event.storeId` says which store.
export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const timestamp = req.headers.get("x-prebit-timestamp");
  const signature = req.headers.get("x-prebit-signature");
  const deliveryId = req.headers.get("x-prebit-delivery-id");
  const eventId = req.headers.get("x-prebit-event-id");

  if (!timestamp || !signature || !PREBIT_CLIENT_SECRET) {
    return NextResponse.json({ error: "Missing signature headers or PREBIT_CLIENT_SECRET" }, { status: 400 });
  }

  const valid = verifyPrebitWebhookSignature({ webhookSecret: PREBIT_CLIENT_SECRET, timestamp, rawBody, signatureHex: signature });
  if (!valid) {
    return NextResponse.json({ error: "Invalid or stale signature" }, { status: 401 });
  }

  const event = JSON.parse(rawBody) as { eventName: string; storeId: string; aggregate: { type: string; id: string } };
  console.log(`[webhook] ${deliveryId} / ${eventId} — ${event.eventName} on store ${event.storeId} (${event.aggregate.type} ${event.aggregate.id})`);

  // TODO: react to event.eventName ("catalog.product.updated.v1",
  // "commerce.order.created.v1", etc.) — see prebit-docs' Webhooks page for
  // the full topic list.

  return NextResponse.json({ ok: true });
}
