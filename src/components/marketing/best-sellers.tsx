import { getFeaturedProducts } from "@/data/products";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { ProductCard } from "@/components/product/product-card";

export function BestSellers() {
  const items = getFeaturedProducts().slice(0, 4);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl tracking-tight text-neutral-950 sm:text-4xl">
                Best sellers
              </h2>
              <p className="mt-2 max-w-lg text-neutral-600">
                Ready-to-ship favorites our clients reorder again and again.
              </p>
            </div>
          </div>
        </ScrollReveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p, i) => (
            <ScrollReveal key={p.id} delay={0.06 * i}>
              <ProductCard product={p} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
