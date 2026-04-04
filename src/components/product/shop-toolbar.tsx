"use client";

import { useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/types";
import { Label } from "@/components/ui/label";
import { ProductCard } from "@/components/product/product-card";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

const categories: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "suits", label: "Suits" },
  { value: "traditional", label: "Traditional" },
  { value: "casual", label: "Casual" },
];

export function ShopToolbar({ products }: { products: Product[] }) {
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [priceMax, setPriceMax] = useState(1000);
  const [size, setSize] = useState<string>("all");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (p.price > priceMax) return false;
      if (size !== "all" && !p.sizes.includes(size)) return false;
      return true;
    });
  }, [products, category, priceMax, size]);

  const sizeOptions = useMemo(() => {
    const s = new Set<string>();
    products.forEach((p) => p.sizes.forEach((x) => s.add(x)));
    return Array.from(s).sort();
  }, [products]);

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm lg:flex-row lg:items-end lg:justify-between">
        <div className="grid flex-1 gap-6 sm:grid-cols-3">
          <div className="space-y-2">
            <Label>Category</Label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as ProductCategory | "all")
              }
              className="flex h-11 w-full rounded-md border border-neutral-200 bg-white px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]/40"
            >
              {categories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label>Max price (${priceMax})</Label>
            <input
              type="range"
              min={50}
              max={1000}
              step={10}
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full accent-[#c9a227]"
            />
          </div>
          <div className="space-y-2">
            <Label>Size</Label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="flex h-11 w-full rounded-md border border-neutral-200 bg-white px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]/40"
            >
              <option value="all">Any</option>
              {sizeOptions.map((sz) => (
                <option key={sz} value={sz}>
                  {sz}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-neutral-600">
          No pieces match those filters — try widening price or size.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <ScrollReveal key={p.id} delay={0.04 * i}>
              <ProductCard product={p} />
            </ScrollReveal>
          ))}
        </div>
      )}
    </div>
  );
}
