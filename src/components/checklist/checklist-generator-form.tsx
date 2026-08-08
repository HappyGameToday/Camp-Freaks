"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Campsite {
  id: string;
  name: string;
}

interface ChecklistItem {
  category: string;
  item: string;
  reason: string;
}

interface GenerateResponse {
  campsiteName: string;
  tripDurationDays: number;
  weatherSource: "forecast" | "out-of-range" | "unavailable";
  items: ChecklistItem[];
}

const todayIso = () => new Date().toISOString().slice(0, 10);

export function ChecklistGeneratorForm({ campsites }: { campsites: Campsite[] }) {
  const [campsiteId, setCampsiteId] = useState(campsites[0]?.id ?? "");
  const [startDate, setStartDate] = useState(todayIso());
  const [tripDurationDays, setTripDurationDays] = useState(2);
  const [guestCount, setGuestCount] = useState(2);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateResponse | null>(null);

  const handleGenerate = async () => {
    if (!campsiteId) {
      toast.error("Select a campsite first");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/checklist/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ campsiteId, startDate, tripDurationDays, guestCount }),
    });
    setLoading(false);
    if (!res.ok) {
      toast.error("Could not generate checklist");
      return;
    }
    const data = await res.json();
    setResult(data);
  };

  const grouped = result
    ? result.items.reduce<Record<string, ChecklistItem[]>>((acc, item) => {
        (acc[item.category] ??= []).push(item);
        return acc;
      }, {})
    : null;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Generate a packing list</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1">
            <Label>Campsite</Label>
            <Select value={campsiteId} onValueChange={setCampsiteId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a campsite" />
              </SelectTrigger>
              <SelectContent>
                {campsites.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label>Start date</Label>
            <Input
              type="date"
              min={todayIso()}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label>Trip duration (days)</Label>
            <Input
              type="number"
              min={1}
              max={14}
              value={tripDurationDays}
              onChange={(e) => setTripDurationDays(Number(e.target.value))}
            />
          </div>
          <div className="space-y-1">
            <Label>Guests</Label>
            <Input
              type="number"
              min={1}
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value))}
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-4">
            <Button onClick={handleGenerate} disabled={loading}>
              {loading ? "Generating..." : "Generate checklist"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {result && grouped && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {result.tripDurationDays}-day trip to {result.campsiteName}
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              {result.weatherSource === "forecast" &&
                "Based on the live Open-Meteo forecast for this campsite"}
              {result.weatherSource === "out-of-range" &&
                "Your trip starts more than 16 days out — live forecasts don't reach that far ahead, so this is base essentials only. Regenerate closer to your trip for weather-specific items."}
              {result.weatherSource === "unavailable" &&
                "Live forecast unavailable right now — showing base essentials only"}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(grouped).map(([category, items]) => (
              <div key={category}>
                <p className="mb-1 text-sm font-semibold">{category}</p>
                <ul className="space-y-1">
                  {items.map((item) => (
                    <li key={item.item} className="text-sm">
                      <span className="font-medium">{item.item}</span>
                      <span className="text-muted-foreground"> — {item.reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
