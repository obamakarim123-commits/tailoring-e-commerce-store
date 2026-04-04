"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scissors, Shirt, Wrench } from "lucide-react";

const services = [
  {
    title: "Custom tailoring",
    desc: "Bespoke fits, fabric curation, and fittings — online or in studio.",
    icon: Scissors,
    href: "/custom-tailoring",
    cta: "Start custom",
  },
  {
    title: "Ready-made outfits",
    desc: "Curated silhouettes in premium materials, sized and shipped fast.",
    icon: Shirt,
    href: "/shop",
    cta: "Browse shop",
  },
  {
    title: "Alterations",
    desc: "Perfect the pieces you love — tapering, hems, and refinements.",
    icon: Wrench,
    href: "/contact",
    cta: "Book alteration",
  },
];

export function FeaturedServices() {
  return (
    <section className="bg-[#fafafa] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl tracking-tight text-neutral-950 sm:text-4xl">
              Everything you need to dress with intention
            </h2>
            <p className="mt-3 text-neutral-600">
              From ceremonial pieces to boardroom staples — one atelier, three
              ways to work with us.
            </p>
          </div>
        </ScrollReveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={0.1 * i}>
              <Card className="h-full border-neutral-200/80 bg-white shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="flex h-full flex-col p-6">
                  <s.icon className="h-8 w-8 text-[#b8860b]" />
                  <h3 className="mt-4 font-serif text-xl">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-neutral-600">{s.desc}</p>
                  <Button variant="outline" className="mt-6 w-full" asChild>
                    <Link href={s.href}>{s.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
