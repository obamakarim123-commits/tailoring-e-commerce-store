import type { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Sparkles, Ruler, Scissors, Truck, Headphones } from "lucide-react";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "From style selection to delivery — a simple process with concierge support at every step.",
};

const steps = [
  {
    icon: Sparkles,
    title: "Discover your look",
    body: "Share the occasion, palette, and silhouettes you love — we suggest fabrics.",
  },
  {
    icon: Ruler,
    title: "Measurements that stick",
    body: "Use our guide, upload a photo set, or book a fitting for precision.",
  },
  {
    icon: Scissors,
    title: "Craft & QC",
    body: "Cut and sewn by master tailors, then inspected for drape and finish.",
  },
  {
    icon: Truck,
    title: "Delivered, tracked",
    body: "Packed with care and tracked to your door — adjustments available where noted.",
  },
  {
    icon: Headphones,
    title: "Concierge support",
    body: "WhatsApp or email us anytime — average response under 3 hours on business days.",
  },
];

const faqs = [
  {
    q: "How long does custom tailoring take?",
    a: "Typically 3–4 weeks depending on fabric sourcing and complexity. Rush options may be available.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes — duties and taxes are calculated at checkout where applicable.",
  },
  {
    q: "What if it does not fit?",
    a: "Eligible custom orders include one complimentary adjustment within 14 days of delivery.",
  },
  {
    q: "Can I visit a studio?",
    a: "Yes — book via the custom form or contact page for in-person fittings in select cities.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl tracking-tight text-neutral-950">
          How it works
        </h1>
        <p className="mt-3 text-neutral-600">
          A refined process designed to remove friction — so you can focus on
          how you want to feel in your clothes.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <ScrollReveal key={s.title} delay={0.06 * i}>
            <div className="h-full rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <s.icon className="h-8 w-8 text-[#b8860b]" />
              <h2 className="mt-4 font-serif text-xl">{s.title}</h2>
              <p className="mt-2 text-sm text-neutral-600">{s.body}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <section className="mt-20 border-t border-neutral-200 pt-14">
        <h2 className="font-serif text-2xl text-neutral-950">FAQ</h2>
        <Accordion type="single" collapsible className="mt-6 w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
