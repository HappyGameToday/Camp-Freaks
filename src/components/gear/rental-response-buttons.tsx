"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { respondToRental } from "@/lib/actions/rentals";

export function RentalResponseButtons({ rentalId }: { rentalId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            await respondToRental(rentalId, "ACCEPTED");
            toast.success("Rental accepted");
          })
        }
      >
        Accept
      </Button>
      <Button
        size="sm"
        variant="outline"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            await respondToRental(rentalId, "DECLINED");
            toast.success("Rental declined");
          })
        }
      >
        Decline
      </Button>
    </div>
  );
}
