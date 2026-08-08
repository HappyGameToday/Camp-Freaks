"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, CreditCard, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { confirmMockPayment } from "@/lib/actions/payments";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

export function SimulatedCheckoutClient({
  bookingId,
  campsiteName,
  campsiteLocation,
  checkIn,
  checkOut,
  nights,
  guestCount,
  amountCents,
  alreadyConfirmed,
}: {
  bookingId: string;
  campsiteName: string;
  campsiteLocation: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guestCount: number;
  amountCents: number;
  alreadyConfirmed: boolean;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<"form" | "processing" | "done">(
    alreadyConfirmed ? "done" : "form"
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
      await confirmMockPayment(bookingId, { fullName, address });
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
            <CardTitle>{campsiteName}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center gap-2 text-primary">
              <CheckCircle2 className="size-5" />
              Payment successful — booking confirmed.
            </div>
            <p className="text-lg font-semibold">RM {(amountCents / 100).toFixed(2)}</p>
            <div className="space-y-2">
              <Button className="w-full" onClick={() => router.push(`/account/bookings/${bookingId}`)}>
                View receipt
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => router.push("/account/bookings")}
              >
                View my bookings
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
      <h1 className="mb-6 text-2xl font-bold">Checkout</h1>
      <p className="mb-6 text-sm text-muted-foreground">
        No real charge occurs. Stripe test keys are not configured for this
        demo, so this checkout is fully simulated — the payment method itself
        is generated automatically; only your name and address are collected,
        for the receipt.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CreditCard className="size-4" />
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
                `Pay RM ${(amountCents / 100).toFixed(2)}`
              )}
            </Button>
            <Link
              href={`/campsites`}
              className="block text-center text-xs text-muted-foreground hover:underline"
            >
              Cancel and go back
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Order summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div>
              <p className="font-medium">{campsiteName}</p>
              <p className="text-muted-foreground">{campsiteLocation}</p>
            </div>
            <Separator />
            <div className="space-y-1 text-muted-foreground">
              <p>
                Check-in: {new Date(checkIn).toLocaleDateString()}
              </p>
              <p>
                Check-out: {new Date(checkOut).toLocaleDateString()}
              </p>
              <p>
                {nights} night{nights === 1 ? "" : "s"} · {guestCount} guest
                {guestCount === 1 ? "" : "s"}
              </p>
            </div>
            <Separator />
            <div className="flex items-center justify-between font-semibold">
              <span>Total</span>
              <span>RM {(amountCents / 100).toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
