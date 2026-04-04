import type { Metadata } from "next";
import { HomeHero } from "@/components/marketing/home-hero";
import { TrustBar } from "@/components/marketing/trust-bar";
import { FeaturedServices } from "@/components/marketing/featured-services";
import { BestSellers } from "@/components/marketing/best-sellers";
import { HowSteps } from "@/components/marketing/how-steps";
import { Testimonials } from "@/components/marketing/testimonials";
import { BeforeAfter } from "@/components/marketing/before-after";
import { FinalCta } from "@/components/marketing/final-cta";
import { StickyCta } from "@/components/conversion/sticky-cta";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Premium tailoring & ready-to-wear",
  description:
    "Tailored to fit. Designed for you. Custom tailoring, ready-made outfits, and alterations — delivered with a modern African luxury touch.",
};

export default function HomePage() {
  const orgJson = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    description:
      "Premium custom tailoring and ready-made African luxury fashion.",
    url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJson) }}
      />
      <HomeHero />
      <TrustBar />
      <FeaturedServices />
      <BestSellers />
      <HowSteps />
      <Testimonials />
      <BeforeAfter />
      <FinalCta />
      <StickyCta />
    </>
  );
}
