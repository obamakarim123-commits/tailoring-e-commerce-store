"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

const beforeImg =
  "https://images.unsplash.com/photo-1521572163474-6864f8cf17db?auto=format&fit=crop&q=80&w=900";
const afterImg =
  "https://images.unsplash.com/photo-1594938298603-ba3cd4e5d278?auto=format&fit=crop&q=80&w=900";

export function BeforeAfter() {
  return (
    <section className="bg-neutral-950 py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">
            Tailoring that transforms silhouette
          </h2>
          <p className="mt-3 max-w-xl text-neutral-300">
            See how precise structure and proportion elevate everyday pieces —
            from first fitting to final stitch.
          </p>
        </ScrollReveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <ScrollReveal>
            <figure className="overflow-hidden rounded-2xl border border-white/10">
              <div className="relative aspect-[4/5]">
                <Image
                  src={beforeImg}
                  alt="Before tailoring — relaxed fit"
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
              <figcaption className="border-t border-white/10 bg-black/40 px-4 py-3 text-sm text-neutral-200">
                Before — off-the-rack proportions
              </figcaption>
            </figure>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <figure className="overflow-hidden rounded-2xl border border-[#c9a227]/30">
              <div className="relative aspect-[4/5]">
                <Image
                  src={afterImg}
                  alt="After tailoring — refined fit"
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
              <figcaption className="border-t border-[#c9a227]/20 bg-black/50 px-4 py-3 text-sm text-[#f5e6a8]">
                After — tailored lines & balance
              </figcaption>
            </figure>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
