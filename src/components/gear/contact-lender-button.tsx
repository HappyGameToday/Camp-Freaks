"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { startThread } from "@/lib/actions/chat";

export function ContactLenderButton({
  lenderId,
  listingId,
  isLoggedIn,
}: {
  lenderId: string;
  listingId: string;
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (!isLoggedIn) {
      router.push(`/login?callbackUrl=/gear/${listingId}`);
      return;
    }
    setLoading(true);
    const threadId = await startThread(lenderId, listingId);
    router.push(`/chat/${threadId}`);
  };

  return (
    <Button variant="outline" className="w-full" onClick={handleClick} disabled={loading}>
      <MessageCircle className="size-4" />
      {loading ? "Opening chat..." : "Contact lender"}
    </Button>
  );
}
