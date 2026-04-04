"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Order, SavedMeasurements } from "@/types";

const demoOrders: Order[] = [
  {
    id: "AE-24089",
    date: "2026-03-12",
    total: 420,
    status: "tailoring",
    items: [{ name: "Midnight Linen Suit", qty: 1 }],
  },
  {
    id: "AE-24012",
    date: "2026-02-01",
    total: 285,
    status: "delivered",
    items: [{ name: "Heritage Kaftan — Gold Trim", qty: 1 }],
  },
];

const defaultMeasurements: SavedMeasurements = {
  chest: "38",
  waist: "32",
  hips: "40",
  inseam: "32",
  sleeve: "34",
  neck: "15.5",
};

interface AccountState {
  email: string | null;
  guestName: string | null;
  orders: Order[];
  measurements: SavedMeasurements | null;
  setEmail: (email: string | null) => void;
  setGuestName: (name: string | null) => void;
  setMeasurements: (m: SavedMeasurements) => void;
  reorder: (orderId: string) => void;
}

export const useAccountStore = create<AccountState>()(
  persist(
    (set, get) => ({
      email: null,
      guestName: null,
      orders: demoOrders,
      measurements: defaultMeasurements,
      setEmail: (email) => set({ email }),
      setGuestName: (guestName) => set({ guestName }),
      setMeasurements: (measurements) => set({ measurements }),
      reorder: (orderId) => {
        const order = get().orders.find((o) => o.id === orderId);
        if (!order) return;
        // Placeholder: real app would add items to cart via API
        console.info("Reorder requested:", order);
      },
    }),
    { name: "ateliere-account" },
  ),
);
