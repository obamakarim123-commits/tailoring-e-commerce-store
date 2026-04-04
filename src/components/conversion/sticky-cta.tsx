"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-neutral-200 bg-white/95 p-3 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-lg gap-2">
        <Button className="flex-1" variant="secondary" asChild>
          <Link href="/shop">Shop Ready-Made</Link>
        </Button>
        <Button className="flex-1" variant="gold" asChild>
          <Link href="/custom-tailoring">Custom Order</Link>
        </Button>
      </div>
    </div>
  );
}
