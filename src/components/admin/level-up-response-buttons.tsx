"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { respondToLevelUpRequest } from "@/lib/actions/skill-quiz";

export function LevelUpResponseButtons({ requestId }: { requestId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            await respondToLevelUpRequest(requestId, "APPROVED");
            toast.success("Level-up approved");
          })
        }
      >
        Approve
      </Button>
      <Button
        size="sm"
        variant="outline"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            await respondToLevelUpRequest(requestId, "REJECTED");
            toast.success("Level-up rejected");
          })
        }
      >
        Reject
      </Button>
    </div>
  );
}
