import { NextResponse } from "next/server";
import { getStripeServer } from "@/lib/stripe";

export async function POST(req: Request) {
  const stripe = getStripeServer();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !secret) {
    return NextResponse.json(
      { error: "Webhook not configured" },
      { status: 503 },
    );
  }

  const sig = req.headers.get("stripe-signature");
  const raw = await req.text();

  if (!sig) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  try {
    const event = stripe.webhooks.constructEvent(raw, sig, secret);
    if (event.type === "checkout.session.completed") {
      // Fulfillment: update order in DB, send confirmation email, etc.
    }
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }
}
