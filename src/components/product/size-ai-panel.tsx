"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

/** Lightweight heuristic — not medical advice; encourages professional fitting. */
function suggestSize(heightIn: number, weightLb: number): string {
  const bmi = (weightLb / (heightIn * heightIn)) * 703;
  if (bmi < 20) return "S";
  if (bmi < 24) return "M";
  if (bmi < 28) return "L";
  if (bmi < 32) return "XL";
  return "XXL";
}

export function SizeAiPanel() {
  const [h, setH] = useState("70");
  const [w, setW] = useState("170");

  const suggestion = useMemo(() => {
    const height = Number(h);
    const weight = Number(w);
    if (!height || !weight || height < 48 || height > 84) return null;
    return suggestSize(height, weight);
  }, [h, w]);

  return (
    <Card className="border-[#c9a227]/25 bg-white">
      <CardContent className="space-y-3 p-4">
        <p className="text-sm font-medium text-neutral-950">AI size suggestion</p>
        <p className="text-xs text-neutral-600">
          Enter height (in) and weight (lb) for a starting size — confirm with our
          measurement guide or a fitting.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="h">Height (in)</Label>
            <Input
              id="h"
              inputMode="decimal"
              value={h}
              onChange={(e) => setH(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="w">Weight (lb)</Label>
            <Input
              id="w"
              inputMode="numeric"
              value={w}
              onChange={(e) => setW(e.target.value)}
            />
          </div>
        </div>
        {suggestion && (
          <p className="text-sm text-neutral-800">
            Suggested starting size:{" "}
            <span className="font-semibold text-[#7a5c12]">{suggestion}</span>
          </p>
        )}
      </CardContent>
    </Card>
  );
}
