import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsAppFab } from "@/components/conversion/whatsapp-fab";
import { ExitIntentPopup } from "@/components/conversion/exit-intent-popup";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Premium custom tailoring and ready-made African luxury. Suits, traditional wear, and everyday pieces — tailored to fit, designed for you.",
  openGraph: {
    title: SITE_NAME,
    description: SITE_TAGLINE,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${inter.variable} ${playfair.variable} flex min-h-full flex-col bg-[#fafafa] font-sans text-neutral-950 antialiased`}
      >
        <AppProviders>
          <SiteHeader />
          <main className="flex-1 pb-24 md:pb-0">{children}</main>
          <SiteFooter />
          <WhatsAppFab />
          <ExitIntentPopup />
        </AppProviders>
      </body>
    </html>
  );
}
