import type { Metadata } from "next";
import { CustomOrderForm } from "@/components/custom/custom-order-form";

export const metadata: Metadata = {
  title: "Custom tailoring",
  description:
    "Design your bespoke piece — outfit type, fabric, measurements, and inspiration. Book a fitting optional.",
};

export default function CustomTailoringPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8860b]">
          Bespoke
        </p>
        <h1 className="mt-2 font-serif text-4xl tracking-tight text-neutral-950">
          Custom tailoring
        </h1>
        <p className="mt-3 text-neutral-600">
          Walk through each step — we respond within 24 hours with fabric
          options, timeline, and pricing.
        </p>
      </div>
      <div className="mt-10">
        <CustomOrderForm />
      </div>
    </div>
  );
}
