import Link from "next/link";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/constants";
import { NewsletterForm } from "@/components/conversion/newsletter-form";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/custom-tailoring", label: "Custom Tailoring" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-4">
            <p className="font-serif text-2xl tracking-tight">{SITE_NAME}</p>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-600">
              Premium custom tailoring and ready-made African luxury. Crafted for
              your measurements, delivered with care.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-950">Explore</p>
            <ul className="mt-4 space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-neutral-600 hover:text-neutral-950"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <p className="text-sm font-semibold text-neutral-950">Stay in the loop</p>
            <p className="text-sm text-neutral-600">
              New drops, tailoring tips, and member-only edits.
            </p>
            <NewsletterForm />
            <p className="text-xs text-neutral-500">
              Email{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="underline underline-offset-2 hover:text-neutral-800"
              >
                {SUPPORT_EMAIL}
              </a>
            </p>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-neutral-200 pt-8 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</span>
          <span>Crafted for fit. Designed for you.</span>
        </div>
      </div>
    </footer>
  );
}
