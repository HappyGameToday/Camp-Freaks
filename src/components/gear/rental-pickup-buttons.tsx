"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { respondToRental } from "@/lib/actions/rentals";

export function RentalPickupButtons({ rentalId }: { rentalId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            await respondToRental(rentalId, "ACTIVE");
            toast.success("Marked as picked up — deposit refunded");
          })
        }
      >
        Picked up (refund deposit)
      </Button>
      <Button
        size="sm"
        variant="outline"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            await respondToRental(rentalId, "NO_SHOW");
            toast.success("Marked as no-show — deposit kept");
          })
        }
      >
        No-show (keep deposit)
      </Button>
    </div>
  );
}
