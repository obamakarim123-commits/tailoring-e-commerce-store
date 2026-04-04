"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

const heroImage =
  "https://images.unsplash.com/photo-1594938298603-ba3cd4e5d278?auto=format&fit=crop&q=80&w=2000";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 text-white">
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt="Tailored outfit — premium craftsmanship"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
      </div>

      <div className="relative mx-auto flex min-h-[min(92vh,820px)] max-w-6xl flex-col justify-center px-4 py-24 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl space-y-6"
        >
          <Badge
            variant="gold"
            className="border-0 bg-white/10 text-[#f5e6a8] backdrop-blur"
          >
            Premium African luxury tailoring
          </Badge>
          <h1 className="font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
            Tailored to Fit. Designed for You.
          </h1>
          <p className="text-lg text-neutral-200 sm:text-xl">
            Premium custom tailoring delivered to your doorstep — suits,
            traditional wear, and everyday pieces with a refined African edge.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg" variant="gold" className="text-base" asChild>
              <Link href="/custom-tailoring">Order Custom Outfit</Link>
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="border border-white/20 bg-white/10 text-white hover:bg-white/20"
              asChild
            >
              <Link href="/shop">Shop Ready-Made</Link>
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-neutral-300">
            <span className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#c9a227] text-[#c9a227]"
                  aria-hidden
                />
              ))}
              <span className="ml-2">500+ satisfied clients</span>
            </span>
            <span className="hidden h-4 w-px bg-white/30 sm:block" />
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs uppercase tracking-wide">
              On-time delivery guarantee
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
