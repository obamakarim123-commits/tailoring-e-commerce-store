"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChevronLeft, ChevronRight, Ruler } from "lucide-react";

const outfitTypes = [
  "Suit / blazer",
  "Traditional / ceremonial",
  "Dress",
  "Shirt / top",
  "Trousers",
  "Other",
];

const fabrics = [
  "Italian wool",
  "Linen blend",
  "Cotton poplin",
  "Silk / satin",
  "African wax print",
  "Let the atelier recommend",
];

const measurements = [
  { id: "chest", label: "Chest (in)" },
  { id: "waist", label: "Waist (in)" },
  { id: "hips", label: "Hips (in)" },
  { id: "inseam", label: "Inseam (in)" },
  { id: "sleeve", label: "Sleeve (in)" },
  { id: "neck", label: "Neck (in)" },
] as const;

export function CustomOrderForm() {
  const [step, setStep] = useState(0);
  const [outfit, setOutfit] = useState(outfitTypes[0]);
  const [fabric, setFabric] = useState(fabrics[0]);
  const [inspiration, setInspiration] = useState<File | null>(null);
  const [notes, setNotes] = useState("");
  const [fitting, setFitting] = useState(false);
  const [dims, setDims] = useState<Record<string, string>>({});

  const steps = [
    "Outfit",
    "Fabric",
    "Inspiration",
    "Measurements",
    "Notes",
  ];

  function next() {
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  function submit() {
    toast.success("Custom order received", {
      description: "Our atelier will reply within 24 hours with next steps.",
    });
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
      <Card className="border-neutral-200 shadow-sm">
        <CardContent className="space-y-8 p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            {steps.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => setStep(i)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  i === step
                    ? "bg-neutral-950 text-white"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                {i + 1}. {label}
              </button>
            ))}
          </div>

          {step === 0 && (
            <div className="space-y-3">
              <Label>Outfit type</Label>
              <select
                value={outfit}
                onChange={(e) => setOutfit(e.target.value)}
                className="flex h-11 w-full rounded-md border border-neutral-200 bg-white px-3 text-sm"
              >
                {outfitTypes.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-3">
              <Label>Fabric direction</Label>
              <select
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                className="flex h-11 w-full rounded-md border border-neutral-200 bg-white px-3 text-sm"
              >
                {fabrics.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <Label htmlFor="inspo">Upload inspiration (optional)</Label>
              <Input
                id="inspo"
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setInspiration(e.target.files?.[0] ?? null)
                }
              />
              {inspiration && (
                <p className="text-xs text-neutral-600">
                  Selected: {inspiration.name}
                </p>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <p className="text-sm text-neutral-600">
                Use a soft tape measure — relaxed posture, no bulky layers.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {measurements.map((m) => (
                  <div key={m.id} className="space-y-1">
                    <Label htmlFor={m.id}>{m.label}</Label>
                    <Input
                      id={m.id}
                      inputMode="decimal"
                      value={dims[m.id] ?? ""}
                      onChange={(e) =>
                        setDims((d) => ({ ...d, [m.id]: e.target.value }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="notes">Special notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Lining preference, event date, contrast stitching…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-neutral-200 p-4">
                <Checkbox
                  id="fit"
                  checked={fitting}
                  onCheckedChange={(v) => setFitting(!!v)}
                />
                <div>
                  <Label htmlFor="fit" className="cursor-pointer">
                    Book a fitting session
                  </Label>
                  <p className="mt-1 text-xs text-neutral-600">
                    In-studio or virtual — we will propose slots after you submit.
                  </p>
                </div>
              </div>
            </div>
          )}

          <Separator />

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <Button
              type="button"
              variant="secondary"
              onClick={back}
              disabled={step === 0}
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button type="button" variant="gold" onClick={next}>
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="button" variant="gold" onClick={submit}>
                Submit Custom Order
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="border-[#c9a227]/30 bg-[#fffdf8]">
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center gap-2 text-[#7a5c12]">
              <Ruler className="h-5 w-5" />
              <p className="font-medium">Measurement guide</p>
            </div>
            <p className="text-sm text-neutral-700">
              Measure over light undergarments. Keep the tape snug but not tight
              — we will verify critical points during QC.
            </p>
            <div className="relative mt-2 aspect-[3/4] overflow-hidden rounded-lg border border-[#c9a227]/20 bg-white">
              <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-xs text-neutral-500">
                Visual diagram: chest at widest, waist at natural crease, hips at
                fullest, inseam from crotch to ankle bone.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
