import type { Metadata } from "next";
import { products } from "@/data/products";
import { ShopToolbar } from "@/components/product/shop-toolbar";

export const metadata: Metadata = {
  title: "Shop ready-made outfits",
  description:
    "Browse suits, traditional wear, and casual pieces. Filter by category, price, and size.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl tracking-tight text-neutral-950">
          Ready-made outfits
        </h1>
        <p className="mt-3 text-neutral-600">
          Curated silhouettes in premium fabrics — fast delivery, effortless
          returns guidance via support.
        </p>
      </div>
      <div className="mt-12">
        <ShopToolbar products={products} />
      </div>
    </div>
  );
}
