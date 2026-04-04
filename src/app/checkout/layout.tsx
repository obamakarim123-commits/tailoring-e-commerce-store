import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Guest checkout with secure Stripe payment and delivery details.",
  robots: { index: false },
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
