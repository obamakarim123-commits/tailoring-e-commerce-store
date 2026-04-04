"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useAccountStore } from "@/store/account-store";
import type { OrderStatus } from "@/types";
import { toast } from "sonner";
import { WHATSAPP_NUMBER } from "@/lib/constants";

const statusLabel: Record<OrderStatus, string> = {
  processing: "Processing",
  tailoring: "In tailoring",
  quality: "Quality check",
  shipped: "Shipped",
  delivered: "Delivered",
};

function TrackOrderMock() {
  const [id, setId] = useState("");
  return (
    <div className="rounded-xl border border-neutral-200 bg-[#fafafa] p-4">
      <Label htmlFor="track">Track an order</Label>
      <div className="mt-2 flex gap-2">
        <Input
          id="track"
          placeholder="e.g. AE-24089"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <Button
          type="button"
          variant="secondary"
          onClick={() =>
            toast.message("Tracking", {
              description:
                id.trim() === ""
                  ? "Enter an order ID from your confirmation email."
                  : `Order ${id.trim()} is on the way — full tracking arrives by email.`,
            })
          }
        >
          Track
        </Button>
      </div>
    </div>
  );
}

export default function AccountPage() {
  const {
    email,
    guestName,
    orders,
    measurements,
    setMeasurements,
    reorder,
  } = useAccountStore();

  const [chest, setChest] = useState(measurements?.chest ?? "");
  const [waist, setWaist] = useState(measurements?.waist ?? "");

  function saveMeasurements() {
    setMeasurements({
      chest,
      waist,
      hips: measurements?.hips ?? "",
      inseam: measurements?.inseam ?? "",
      sleeve: measurements?.sleeve ?? "",
      neck: measurements?.neck ?? "",
    });
    toast.success("Measurements saved");
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="font-serif text-4xl tracking-tight text-neutral-950">
        Account
      </h1>
      <p className="mt-2 text-neutral-600">
        {guestName || email
          ? `Signed in as ${guestName ?? email}`
          : "Guest profile — save measurements for faster reordering."}
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <section className="space-y-6">
          <h2 className="font-serif text-2xl">Order history</h2>
          <div className="space-y-4">
            {orders.map((o) => (
              <div
                key={o.id}
                className="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-neutral-950">{o.id}</p>
                  <p className="text-sm text-neutral-500">{o.date}</p>
                  <ul className="mt-2 text-sm text-neutral-700">
                    {o.items.map((i) => (
                      <li key={i.name}>
                        {i.name} × {i.qty}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <Badge variant="gold">{statusLabel[o.status]}</Badge>
                  <span className="font-semibold">${o.total}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      reorder(o.id);
                      toast.message("Reorder", {
                        description:
                          "We added this request to your concierge queue (demo).",
                      });
                    }}
                  >
                    Reorder
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          <TrackOrderMock />
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <h2 className="font-serif text-xl">Saved measurements</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Reuse across custom orders — update anytime.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="chest">Chest</Label>
                <Input
                  id="chest"
                  value={chest}
                  onChange={(e) => setChest(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="waist">Waist</Label>
                <Input
                  id="waist"
                  value={waist}
                  onChange={(e) => setWaist(e.target.value)}
                />
              </div>
            </div>
            <Button className="mt-4 w-full" onClick={saveMeasurements}>
              Save measurements
            </Button>
          </div>
          <div className="rounded-2xl border border-dashed border-neutral-300 p-4 text-sm text-neutral-600">
            <p className="font-medium text-neutral-950">Live chat</p>
            <p className="mt-1">
              Connect on WhatsApp for real-time fitting help — average reply
              under 15 minutes on business days.
            </p>
            <Button className="mt-3 w-full" variant="secondary" asChild>
              <Link
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open WhatsApp
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
