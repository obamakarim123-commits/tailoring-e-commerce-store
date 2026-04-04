"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEmail("");
      toast.success("You are on the list. Welcome to Atelière.");
    }, 600);
  }

  return (
    <form onSubmit={onSubmit} className="flex max-w-md flex-col gap-2 sm:flex-row">
      <Input
        type="email"
        required
        placeholder="you@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="h-11 flex-1 bg-white"
        autoComplete="email"
      />
      <Button type="submit" variant="gold" disabled={loading} className="shrink-0">
        {loading ? "…" : "Join"}
      </Button>
    </form>
  );
}
