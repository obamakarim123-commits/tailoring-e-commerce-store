"use client";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Star } from "lucide-react";

const quotes = [
  {
    name: "Amara K.",
    role: "Creative Director",
    text: "The fit is unreal. My kaftan arrived ahead of schedule and the fabric feels expensive in the best way.",
  },
  {
    name: "James O.",
    role: "Finance Lead",
    text: "I have ordered three suits. Measurements were spot-on after the first fitting — reordering is effortless.",
  },
  {
    name: "Leila M.",
    role: "Entrepreneur",
    text: "Finally an atelier that respects timelines. Clear updates, beautiful packaging, compliments every time.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <h2 className="text-center font-serif text-3xl tracking-tight text-neutral-950 sm:text-4xl">
            Loved by clients who value craft
          </h2>
        </ScrollReveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {quotes.map((q, i) => (
            <ScrollReveal key={q.name} delay={0.08 * i}>
              <blockquote className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-[#fafafa] p-6">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-[#c9a227] text-[#c9a227]"
                    />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-neutral-700">
                  “{q.text}”
                </p>
                <footer className="mt-6 text-sm">
                  <span className="font-semibold text-neutral-950">{q.name}</span>
                  <span className="text-neutral-500"> — {q.role}</span>
                </footer>
              </blockquote>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
