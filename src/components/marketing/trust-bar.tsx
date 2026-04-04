"use client";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Truck, ShieldCheck, Sparkles } from "lucide-react";

const items = [
  {
    icon: Sparkles,
    title: "Hand-finished quality",
    body: "Master tailors, premium fabrics, obsessive detail.",
  },
  {
    icon: Truck,
    title: "Tracked delivery",
    body: "Doorstep shipping with updates at every milestone.",
  },
  {
    icon: ShieldCheck,
    title: "Fit promise",
    body: "Complimentary adjustments on eligible custom orders.",
  },
];

export function TrustBar() {
  return (
    <section className="border-b border-neutral-200 bg-white py-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3 sm:px-6">
        {items.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 0.08}>
            <div className="flex gap-4">
              <item.icon className="mt-0.5 h-6 w-6 shrink-0 text-[#b8860b]" />
              <div>
                <p className="font-medium text-neutral-950">{item.title}</p>
                <p className="mt-1 text-sm text-neutral-600">{item.body}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
