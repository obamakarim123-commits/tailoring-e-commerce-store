"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => setZoom((z) => !z)}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]/40"
        aria-label={zoom ? "Zoom out" : "Zoom in"}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0.85 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.85 }}
            transition={{ duration: 0.25 }}
            className="relative h-full w-full"
          >
            <Image
              src={images[active]}
              alt={alt}
              fill
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
              className={
                zoom
                  ? "object-cover object-center scale-110 transition-transform duration-500"
                  : "object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
              }
            />
          </motion.div>
        </AnimatePresence>
      </button>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
              i === active
                ? "border-[#c9a227]"
                : "border-transparent ring-1 ring-neutral-200"
            }`}
            aria-label={`View image ${i + 1}`}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="64px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
