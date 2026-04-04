"use client";

import { Star } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

const reviews = [
  {
    author: "Nia R.",
    rating: 5,
    title: "Worth every penny",
    body: "Fabric quality is exceptional and the shoulders sit exactly where they should.",
  },
  {
    author: "David T.",
    rating: 5,
    title: "Sharp and comfortable",
    body: "Wore it on a 14-hour day — still looked crisp for evening drinks.",
  },
];

export function ProductReviews() {
  return (
    <section className="mt-16 border-t border-neutral-200 pt-12">
      <h2 className="font-serif text-2xl text-neutral-950">Client reviews</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {reviews.map((r, i) => (
          <ScrollReveal key={r.author} delay={0.06 * i}>
            <article className="rounded-xl border border-neutral-200 bg-[#fafafa] p-5">
              <div className="flex gap-0.5">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-[#c9a227] text-[#c9a227]"
                  />
                ))}
              </div>
              <h3 className="mt-3 font-medium text-neutral-950">{r.title}</h3>
              <p className="mt-2 text-sm text-neutral-600">{r.body}</p>
              <p className="mt-3 text-xs text-neutral-500">{r.author}</p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
