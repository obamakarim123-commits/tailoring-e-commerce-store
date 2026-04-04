import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false },
};

export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8860b]">
        Thank you
      </p>
      <h1 className="mt-3 font-serif text-3xl text-neutral-950">
        Payment received
      </h1>
      <p className="mt-3 text-neutral-600">
        You will receive a confirmation email with tracking as soon as your
        order is processed.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button asChild variant="gold">
          <Link href="/shop">Keep shopping</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/account">View account</Link>
        </Button>
      </div>
    </div>
  );
}
