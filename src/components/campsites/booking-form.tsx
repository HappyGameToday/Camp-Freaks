"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { DateRange } from "react-day-picker";
import { toast } from "sonner";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createBooking } from "@/lib/actions/bookings";
import { nightsBetween } from "@/lib/booking/availability";

export function BookingForm({
  campsiteId,
  pricePerNightCents,
  maxGuests,
  bookedRanges,
  isLoggedIn,
}: {
  campsiteId: string;
  pricePerNightCents: number;
  maxGuests: number;
  bookedRanges: { from: Date; to: Date }[];
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const [range, setRange] = useState<DateRange | undefined>();
  const [guestCount, setGuestCount] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const nights = range?.from && range?.to ? nightsBetween(range.from, range.to) : 0;
  const total = nights * pricePerNightCents;

  const handleBook = async () => {
    if (!isLoggedIn) {
      router.push(`/login?callbackUrl=/campsites/${campsiteId}`);
      return;
    }
    if (!range?.from || !range?.to) {
      toast.error("Select check-in and check-out dates");
      return;
    }
    setSubmitting(true);
    const result = await createBooking({
      campsiteId,
      checkIn: range.from.toISOString(),
      checkOut: range.to.toISOString(),
      guestCount,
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
        disabled={[{ before: new Date() }, ...bookedRanges]}
        numberOfMonths={1}
        className="rounded-md border"
      />
      <div className="space-y-1">
        <Label htmlFor="guestCount">Guests</Label>
        <Input
          id="guestCount"
          type="number"
          min={1}
          max={maxGuests}
          value={guestCount}
          onChange={(e) => setGuestCount(Number(e.target.value))}
        />
        <p className="text-xs text-muted-foreground">Up to {maxGuests} guests</p>
      </div>
      {nights > 0 && (
        <p className="text-sm">
          {nights} night(s) × RM {(pricePerNightCents / 100).toFixed(2)} ={" "}
          <span className="font-semibold">RM {(total / 100).toFixed(2)}</span>
        </p>
      )}
      <Button className="w-full" onClick={handleBook} disabled={submitting}>
        {submitting ? "Booking..." : isLoggedIn ? "Book now" : "Log in to book"}
      </Button>
    </div>
  );
}
