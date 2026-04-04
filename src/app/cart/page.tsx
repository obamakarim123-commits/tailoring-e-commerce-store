"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore, cartSubtotal } from "@/store/cart-store";
import { DELIVERY_FEE } from "@/lib/constants";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCartStore();
  const subtotal = cartSubtotal(items);
  const total = subtotal + (items.length ? DELIVERY_FEE : 0);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-serif text-3xl text-neutral-950">Your cart is empty</h1>
        <p className="mt-3 text-neutral-600">
          Discover ready-made pieces or start a bespoke order.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="gold">
            <Link href="/shop">Shop ready-made</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/custom-tailoring">Custom tailoring</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="font-serif text-4xl tracking-tight text-neutral-950">
        Cart
      </h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {items.map((line) => (
            <div
              key={line.id}
              className="flex gap-4 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"
            >
              <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                <Image
                  src={line.image}
                  alt={line.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link
                    href={`/shop/${line.slug}`}
                    className="font-medium text-neutral-950 hover:underline"
                  >
                    {line.name}
                  </Link>
                  <p className="text-sm text-neutral-500">Size {line.size}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="h-9 w-9 p-0"
                      onClick={() =>
                        updateQuantity(line.id, line.quantity - 1)
                      }
                    >
                      −
                    </Button>
                    <span className="w-8 text-center text-sm">{line.quantity}</span>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="h-9 w-9 p-0"
                      onClick={() =>
                        updateQuantity(line.id, line.quantity + 1)
                      }
                    >
                      +
                    </Button>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-neutral-500"
                    onClick={() => removeItem(line.id)}
                  >
                    Remove
                  </Button>
                </div>
              </div>
              <div className="text-right font-semibold">
                ${(line.price * line.quantity).toFixed(0)}
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl">Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(0)}</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Delivery</span>
              <span>${DELIVERY_FEE}</span>
            </div>
            <Separator className="my-3" />
            <div className="flex justify-between text-base font-semibold text-neutral-950">
              <span>Total</span>
              <span>${total.toFixed(0)}</span>
            </div>
          </div>
          <Button className="mt-6 w-full" variant="gold" size="lg" asChild>
            <Link href="/checkout">Checkout</Link>
          </Button>
          <p className="mt-3 text-center text-xs text-neutral-500">
            Guest checkout available — pay securely with Stripe.
          </p>
        </div>
      </div>
    </div>
  );
}
