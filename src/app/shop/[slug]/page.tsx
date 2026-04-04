import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, getProductBySlug } from "@/data/products";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductBuyBox } from "@/components/product/product-buy-box";
import { ProductReviews } from "@/components/product/product-reviews";
import { ProductJsonLd } from "@/components/seo/product-json-ld";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const base =
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const url = `${base}/shop/${product.slug}`;

  return (
    <>
      <ProductJsonLd product={product} url={url} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <ScrollReveal>
            <ProductGallery images={product.images} alt={product.name} />
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <ProductBuyBox product={product} />
          </ScrollReveal>
        </div>
        <ProductReviews />
      </div>
    </>
  );
}
