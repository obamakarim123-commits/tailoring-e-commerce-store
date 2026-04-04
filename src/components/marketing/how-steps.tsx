"use client";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Palette, Ruler, Package } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "Choose your style",
    body: "Pick a silhouette or bring inspiration — we guide fabric and details.",
    icon: Palette,
  },
  {
    n: "02",
    title: "Submit measurements",
    body: "Use our visual guide or book a fitting for precision you can trust.",
    icon: Ruler,
  },
  {
    n: "03",
    title: "Get it delivered",
    body: "We craft, quality-check, and ship with tracking to your door.",
    icon: Package,
  },
];

export function HowSteps() {
  return (
    <section className="border-y border-neutral-200 bg-[#fafafa] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <h2 className="text-center font-serif text-3xl tracking-tight text-neutral-950 sm:text-4xl">
            How it works
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-neutral-600">
            Three calm steps from idea to garment — no guesswork, no clutter.
          </p>
        </ScrollReveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <ScrollReveal key={s.n} delay={0.1 * i}>
              <div className="relative rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8860b]">
                  Step {s.n}
                </span>
                <s.icon className="mt-4 h-8 w-8 text-neutral-950" />
                <h3 className="mt-4 font-serif text-xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {s.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
