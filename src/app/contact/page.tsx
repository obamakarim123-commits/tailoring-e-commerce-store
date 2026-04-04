import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { SUPPORT_EMAIL, WHATSAPP_NUMBER } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the atelier for styling, orders, or partnerships — email, WhatsApp, or the form.",
};

export default function ContactPage() {
  const wa = `https://wa.me/${WHATSAPP_NUMBER}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h1 className="font-serif text-4xl tracking-tight text-neutral-950">
            Contact
          </h1>
          <p className="mt-3 text-neutral-600">
            Styling questions, order updates, or press — reach us directly.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-neutral-700">
            <li>
              Email:{" "}
              <a
                className="font-medium text-neutral-950 underline underline-offset-4"
                href={`mailto:${SUPPORT_EMAIL}`}
              >
                {SUPPORT_EMAIL}
              </a>
            </li>
            <li>
              WhatsApp:{" "}
              <a
                className="font-medium text-neutral-950 underline underline-offset-4"
                href={wa}
                target="_blank"
                rel="noreferrer"
              >
                Chat with the atelier
              </a>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
