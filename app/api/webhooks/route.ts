import { NextRequest, NextResponse } from "next/server";
import { verifyPrebitWebhookSignature } from "@prebit/sdk";

// POST /api/webhooks — register this URL (via a tunnel while developing,
// see `prebit dev`) as your installation's webhookEndpointUrl. Verifies the
// HMAC signature Prebit sends on every delivery before trusting the body.
//
// TODO (real app): PREBIT_WEBHOOK_SECRET here is a single env var for this
// template's demo purposes. In a real multi-merchant app, EVERY
// installation gets its OWN webhook secret — look it up from your own
// database by the installation the delivery is for (Prebit doesn't put an
// installation id in a header today; correlate via whatever your OAuth
// callback persisted, e.g. by storeId in the payload once you've decoded
// it, or by which of your registered endpoints received the call).
export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const timestamp = req.headers.get("x-prebit-timestamp");
  const signature = req.headers.get("x-prebit-signature");
  const deliveryId = req.headers.get("x-prebit-delivery-id");
  const eventId = req.headers.get("x-prebit-event-id");

  const webhookSecret = process.env.PREBIT_WEBHOOK_SECRET ?? "";

  if (!timestamp || !signature || !webhookSecret) {
    return NextResponse.json({ error: "Missing signature headers or PREBIT_WEBHOOK_SECRET" }, { status: 400 });
  }

  const valid = verifyPrebitWebhookSignature({ webhookSecret, timestamp, rawBody, signatureHex: signature });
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
