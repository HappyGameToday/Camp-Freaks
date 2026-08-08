"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { DateRange } from "react-day-picker";
import { toast } from "sonner";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { createRentalRequest } from "@/lib/actions/rentals";
import { nightsBetween } from "@/lib/booking/availability";

const DEPOSIT_RATE = 0.2;

export function RentalForm({
  listingId,
  dailyRateCents,
  unavailableRanges,
  isLoggedIn,
}: {
  listingId: string;
  dailyRateCents: number;
  unavailableRanges: { from: Date; to: Date }[];
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const [range, setRange] = useState<DateRange | undefined>();
  const [submitting, setSubmitting] = useState(false);

  const days = range?.from && range?.to ? nightsBetween(range.from, range.to) : 0;
  const total = days * dailyRateCents;
  const deposit = Math.round(total * DEPOSIT_RATE);

  const handleRequest = async () => {
    if (!isLoggedIn) {
      router.push(`/login?callbackUrl=/gear/${listingId}`);
      return;
    }
    if (!range?.from || !range?.to) {
      toast.error("Select a start and end date");
      return;
    }
    setSubmitting(true);
    const result = await createRentalRequest({
      listingId,
      startDate: range.from.toISOString(),
      endDate: range.to.toISOString(),
    });
    setSubmitting(false);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    router.push(result.checkoutUrl);
  };

  return (
    <div className="space-y-4">
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        disabled={[{ before: new Date() }, ...unavailableRanges]}
        numberOfMonths={1}
        className="rounded-md border"
      />
      {days > 0 && (
        <div className="space-y-1 text-sm">
          <p>
            {days} day(s) × RM {(dailyRateCents / 100).toFixed(2)} ={" "}
            <span className="font-semibold">RM {(total / 100).toFixed(2)}</span>
          </p>
          <p className="text-muted-foreground">
            A 20% no-show deposit of RM {(deposit / 100).toFixed(2)} is collected now.
            Refunded once you collect the gear at pickup — kept only if you don&apos;t show
            up.
          </p>
        </div>
      )}
      <Button className="w-full" onClick={handleRequest} disabled={submitting}>
        {submitting ? "Requesting..." : isLoggedIn ? "Request to rent" : "Log in to request"}
      </Button>
    </div>
  );
}
