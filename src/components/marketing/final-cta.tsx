"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-[#fafafa] py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(201,162,39,0.12),_transparent_55%)]" />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-serif text-3xl tracking-tight text-neutral-950 sm:text-4xl">
            Start Your Custom Order Today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-600">
            Tell us your occasion, your palette, and your fit goals — we will
            reply with a clear plan and timeline.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" variant="gold" className="text-base" asChild>
              <Link href="/custom-tailoring">Begin custom order</Link>
            </Button>
            <Button size="lg" variant="secondary" className="text-base" asChild>
              <Link href="/contact">Speak with a stylist</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
