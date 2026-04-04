"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { useCartStore, cartSubtotal } from "@/store/cart-store";
import { useAccountStore } from "@/store/account-store";
import { DELIVERY_FEE } from "@/lib/constants";
import { toast } from "sonner";

export default function CheckoutPage() {
  const { items, clear } = useCartStore();
  const setGuestName = useAccountStore((s) => s.setGuestName);
  const setEmail = useAccountStore((s) => s.setEmail);
  const [email, setEmailLocal] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postal, setPostal] = useState("");
  const [guest, setGuest] = useState(true);
  const [loading, setLoading] = useState(false);

  const subtotal = cartSubtotal(items);
  const total = subtotal + (items.length ? DELIVERY_FEE : 0);

  async function pay() {
    if (!items.length) {
      toast.error("Your cart is empty.");
      return;
    }
    if (!email.trim() || !name.trim() || !address.trim()) {
      toast.error("Please complete shipping details.");
      return;
    }
    setLoading(true);
    setGuestName(name);
    setEmail(email);
    try {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            name: i.name,
            price: i.price,
            quantity: i.quantity,
          })),
          email,
          deliveryFee: DELIVERY_FEE,
          successPath: `${origin}/checkout/success`,
          cancelPath: `${origin}/checkout`,
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok) {
        toast.error(data.error ?? "Checkout unavailable");
        setLoading(false);
        return;
      }
      if (data.url) {
        clear();
        window.location.href = data.url;
        return;
      }
      toast.error("Could not start checkout");
    } catch {
      toast.error("Network error — try again.");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-serif text-3xl">Nothing to checkout</h1>
        <p className="mt-3 text-neutral-600">Add items to your cart first.</p>
        <Button className="mt-8" asChild variant="gold">
          <Link href="/shop">Continue shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="font-serif text-4xl tracking-tight text-neutral-950">
        Checkout
      </h1>
      <p className="mt-2 text-neutral-600">
        Guest checkout — pay securely with Stripe. Create an account later to
        track orders.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <Checkbox
              id="guest"
              checked={guest}
              onCheckedChange={(v) => setGuest(!!v)}
            />
            <div>
              <Label htmlFor="guest" className="cursor-pointer">
                Continue as guest
              </Label>
              <p className="text-xs text-neutral-500">
                We will email your receipt and tracking updates.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="nm">Full name</Label>
              <Input
                id="nm"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="em">Email</Label>
              <Input
                id="em"
                type="email"
                value={email}
                onChange={(e) => setEmailLocal(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="ad">Address</Label>
              <Input
                id="ad"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ct">City</Label>
              <Input
                id="ct"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pc">Postal code</Label>
              <Input
                id="pc"
                value={postal}
                onChange={(e) => setPostal(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="h-fit space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl">Order total</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(0)}</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Delivery</span>
              <span>${DELIVERY_FEE}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>${total.toFixed(0)}</span>
            </div>
          </div>
          <Button
            className="w-full"
            variant="gold"
            size="lg"
            onClick={pay}
            disabled={loading}
          >
            {loading ? "Redirecting…" : "Pay with Stripe"}
          </Button>
          <p className="text-center text-xs text-neutral-500">
            Secure payment powered by Stripe. Configure STRIPE_SECRET_KEY for
            production.
          </p>
        </div>
      </div>
    </div>
  );
}
