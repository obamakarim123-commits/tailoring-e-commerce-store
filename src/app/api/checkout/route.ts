import { NextResponse } from "next/server";
import { getStripeServer } from "@/lib/stripe";
import { DELIVERY_FEE } from "@/lib/constants";

export async function POST(req: Request) {
  const stripe = getStripeServer();
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe is not configured. Add STRIPE_SECRET_KEY." },
      { status: 503 },
    );
  }

  const body = await req.json();
  const {
    items,
    email,
    deliveryFee = DELIVERY_FEE,
    successPath,
    cancelPath,
  } = body as {
    items: { name: string; price: number; quantity: number }[];
    email?: string;
    deliveryFee?: number;
    successPath: string;
    cancelPath: string;
  };

  if (!items?.length || !successPath || !cancelPath) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const line_items = items.map((i) => ({
    price_data: {
      currency: "usd",
      product_data: { name: i.name },
      unit_amount: Math.round(i.price * 100),
    },
    quantity: i.quantity,
  }));

  line_items.push({
    price_data: {
      currency: "usd",
      product_data: { name: "Delivery" },
      unit_amount: Math.round((deliveryFee ?? DELIVERY_FEE) * 100),
    },
    quantity: 1,
  });

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: email,
    line_items,
    success_url: `${successPath}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: cancelPath,
  });

  if (!session.url) {
    return NextResponse.json(
      { error: "Could not create checkout session" },
      { status: 500 },
    );
  }

  return NextResponse.json({ url: session.url });
}
