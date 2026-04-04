"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const STORAGE_KEY = "ateliere-exit-offer";

export function ExitIntentPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      return;
    }

    const onLeave = (e: MouseEvent) => {
      if (e.clientY > 0) return;
      try {
        if (localStorage.getItem(STORAGE_KEY)) return;
      } catch {
        /* ignore */
      }
      setOpen(true);
    };

    document.documentElement.addEventListener("mouseleave", onLeave);
    return () =>
      document.documentElement.removeEventListener("mouseleave", onLeave);
  }, []);

  function claim() {
    if (!email.trim()) {
      toast.error("Enter your email to unlock the offer.");
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    toast.success("10% off applied — check your inbox.");
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">
            Before you go — 10% off your first order
          </DialogTitle>
          <DialogDescription>
            Join our list for tailoring tips, exclusive edits, and instant savings.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button variant="gold" onClick={claim} className="shrink-0">
            Unlock
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
