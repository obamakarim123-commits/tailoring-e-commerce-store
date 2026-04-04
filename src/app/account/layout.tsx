import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account",
  description:
    "Order history, tracking, saved measurements, and concierge reordering.",
};

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
