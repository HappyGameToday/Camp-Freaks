"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { confirmMockRentalDeposit } from "@/lib/actions/payments";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

export function RentalCheckoutClient({
  rentalId,
  listingTitle,
  startDate,
  endDate,
  totalPriceCents,
  depositCents,
  alreadyPaid,
}: {
  rentalId: string;
  listingTitle: string;
  startDate: string;
  endDate: string;
  totalPriceCents: number;
  depositCents: number;
  alreadyPaid: boolean;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<"form" | "processing" | "done">(
    alreadyPaid ? "done" : "form"
  );
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");

  const handlePay = async () => {
    if (fullName.trim().length < 2) {
      toast.error("Enter your full name");
      return;
    }
    if (address.trim().length < 10) {
      toast.error("Enter a complete address");
      return;
    }
    setStatus("processing");
    try {
      await confirmMockRentalDeposit(rentalId, { fullName, address });
      setStatus("done");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Payment failed");
      setStatus("form");
    }
  };

  if (status === "done") {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-md flex-col justify-center px-4 py-12">
        <Card>
          <CardHeader>
            <div className="mb-2">
              <Badge variant="secondary">Simulated Payment — Test Mode</Badge>
            </div>
            <CardTitle>{listingTitle}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center gap-2 text-primary">
              <CheckCircle2 className="size-5" />
              Deposit paid — request sent to the lender.
            </div>
            <p className="text-lg font-semibold">RM {(depositCents / 100).toFixed(2)}</p>
            <div className="space-y-2">
              <Button className="w-full" onClick={() => router.push(`/account/rentals/${rentalId}`)}>
                View receipt
              </Button>
              <Button variant="outline" className="w-full" onClick={() => router.push("/account/rentals")}>
                View my rentals
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-2">
        <Badge variant="secondary">Simulated Payment — Test Mode</Badge>
      </div>
      <h1 className="mb-6 text-2xl font-bold">No-Show Deposit</h1>
      <p className="mb-6 text-sm text-muted-foreground">
        No real charge occurs. This 20% deposit holds your gear reservation — the lender
        refunds it once you collect the gear in person at pickup, and keeps it only if you
        don&apos;t show up. The payment method itself is generated automatically; only your
        name and address are collected, for the receipt.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldCheck className="size-4" />
              Your details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                placeholder="Ahmad Bin Ismail"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={status === "processing"}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                rows={3}
                placeholder="12 Jalan Bunga Raya, 50450 Kuala Lumpur"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                disabled={status === "processing"}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Payment method: auto-generated on confirmation (simulation only — no card
              details are collected).
            </p>
            <Button className="w-full" onClick={handlePay} disabled={status === "processing"}>
              {status === "processing" ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Processing payment...
                </span>
              ) : (
                `Pay RM ${(depositCents / 100).toFixed(2)} deposit`
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Rental summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div>
              <p className="font-medium">{listingTitle}</p>
            </div>
            <Separator />
            <div className="space-y-1 text-muted-foreground">
              <p>Pickup: {new Date(startDate).toLocaleDateString()}</p>
              <p>Return by: {new Date(endDate).toLocaleDateString()}</p>
            </div>
            <Separator />
            <div className="space-y-1">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Rental total</span>
                <span>RM {(totalPriceCents / 100).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between font-semibold">
                <span>Deposit due now</span>
                <span>RM {(depositCents / 100).toFixed(2)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                The remaining balance is settled directly with the lender at pickup.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
