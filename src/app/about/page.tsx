import type { Metadata } from "next";
import Image from "next/image";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Modern African luxury tailoring — craft-first, client-led, built for global delivery.",
};

const portrait =
  "https://images.unsplash.com/photo-1558171813-49c8d68d8a37?auto=format&fit=crop&q=80&w=1200";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <ScrollReveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-neutral-200">
            <Image
              src={portrait}
              alt="Atelier craftsmanship"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </div>
        </ScrollReveal>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8860b]">
            Our story
          </p>
          <h1 className="mt-2 font-serif text-4xl tracking-tight text-neutral-950">
            Modern African luxury, cut with precision
          </h1>
          <div className="mt-6 space-y-4 text-neutral-600 leading-relaxed">
            <p>
              {SITE_NAME} was founded on a simple belief: luxury should feel
              personal, not precious. We blend heritage textiles with contemporary
              tailoring — so every piece carries culture and clarity.
            </p>
            <p>
              From Lagos to London, our clients choose us for fit, speed, and
              transparency. Small batches, master craftspeople, and a digital
              experience that respects your time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
