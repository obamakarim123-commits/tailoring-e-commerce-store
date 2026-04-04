"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SITE_NAME } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCartStore } from "@/store/cart-store";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/custom-tailoring", label: "Custom Tailoring" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const count = useCartStore((s) =>
    s.items.reduce((n, i) => n + i.quantity, 0),
  );

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.25rem] sm:px-6">
        <Link
          href="/"
          className="font-serif text-xl tracking-tight text-neutral-950 sm:text-2xl"
        >
          {SITE_NAME}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950",
                pathname === item.href && "text-neutral-950",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
            <Link href="/account">Account</Link>
          </Button>
          <Button variant="gold" size="sm" className="hidden sm:inline-flex" asChild>
            <Link href="/custom-tailoring">Order Custom</Link>
          </Button>
          <Button variant="ghost" size="icon" className="relative" asChild>
            <Link href="/cart" aria-label="Cart">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-neutral-950 px-1 text-[10px] font-semibold text-white">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-6">
              <span className="font-serif text-lg">{SITE_NAME}</span>
              <nav className="flex flex-col gap-4">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "text-base font-medium",
                      pathname === item.href
                        ? "text-neutral-950"
                        : "text-neutral-600",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-neutral-600"
                >
                  Account
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-neutral-600"
                >
                  Cart {count > 0 ? `(${count})` : ""}
                </Link>
              </nav>
              <Button className="w-full" asChild>
                <Link href="/custom-tailoring" onClick={() => setOpen(false)}>
                  Order Custom Outfit
                </Link>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
