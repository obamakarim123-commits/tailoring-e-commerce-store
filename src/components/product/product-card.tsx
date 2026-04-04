"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/cart-store";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    const size = product.sizes[Math.floor(product.sizes.length / 2)] ?? "M";
    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0] ?? "",
      size,
    });
    toast.success("Added to cart", { description: product.name });
  }

  const href = `/shop/${product.slug}`;

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md">
        <Link href={href} className="group block">
          <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width:768px) 100vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {product.limitedSlots && (
              <Badge
                className="absolute left-3 top-3 border-0 bg-black/70 text-white"
                variant="secondary"
              >
                Limited slots
              </Badge>
            )}
          </div>
        </Link>
        <div className="space-y-3 p-4">
          <Link href={href} className="group block">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-serif text-lg leading-snug text-neutral-950 group-hover:underline">
                {product.name}
              </h3>
              <div className="text-right">
                <p className="font-semibold text-neutral-950">${product.price}</p>
                {product.compareAtPrice && (
                  <p className="text-xs text-neutral-400 line-through">
                    ${product.compareAtPrice}
                  </p>
                )}
              </div>
            </div>
          </Link>
          <div className="flex gap-2">
            <Button type="button" className="flex-1" onClick={quickAdd}>
              Add to Cart
            </Button>
            <Button type="button" variant="outline" className="flex-1" asChild>
              <Link href={href}>Customize</Link>
            </Button>
          </div>
          <p className="text-xs text-neutral-500">
            Choose size and add custom measurements on the product page.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
