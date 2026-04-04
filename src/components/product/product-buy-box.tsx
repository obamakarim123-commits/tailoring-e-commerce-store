"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cart-store";
import { toast } from "sonner";
import { SizeAiPanel } from "@/components/product/size-ai-panel";

export function ProductBuyBox({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes[0] ?? "M");
  const [customMeasurements, setCustomMeasurements] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  function addToCart() {
    addItem({
      slug: product.slug,
      name: `${product.name}${customMeasurements ? " (custom measurements)" : ""}`,
      price: product.price + (customMeasurements ? 35 : 0),
      image: product.images[0],
      size,
    });
    toast.success("Added to cart", { description: product.name });
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">
            {product.name}
          </h1>
          {product.limitedSlots && (
            <Badge variant="gold">Limited slots this week</Badge>
          )}
        </div>
        <p className="mt-4 text-neutral-600 leading-relaxed">{product.description}</p>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-2xl font-semibold">${product.price}</span>
          {product.compareAtPrice && (
            <span className="text-lg text-neutral-400 line-through">
              ${product.compareAtPrice}
            </span>
          )}
        </div>
      </div>

      <Separator />

      <div className="space-y-2">
        <Label htmlFor="size">Size</Label>
        <select
          id="size"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="flex h-11 w-full max-w-xs rounded-md border border-neutral-200 bg-white px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]/40"
        >
          {product.sizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <SizeAiPanel />

      <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-[#fafafa] p-4">
        <Checkbox
          id="custom"
          checked={customMeasurements}
          onCheckedChange={(v) => setCustomMeasurements(!!v)}
        />
        <div>
          <Label htmlFor="custom" className="cursor-pointer">
            Custom measurement service (+$35)
          </Label>
          <p className="mt-1 text-xs text-neutral-600">
            We follow up with a measurement worksheet and video guide. Ideal for
            non-standard fits.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button size="lg" variant="gold" className="flex-1" onClick={addToCart}>
          Add to cart
        </Button>
        <Button size="lg" variant="secondary" className="flex-1" asChild>
          <Link href="/custom-tailoring">Full bespoke order</Link>
        </Button>
      </div>

      <p className="text-xs text-amber-900/80">
        Limited tailoring slots available this week — reserve early for event
        deadlines.
      </p>
    </div>
  );
}
