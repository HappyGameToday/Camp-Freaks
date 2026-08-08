"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, Truck } from "lucide-react";
import { toast } from "sonner";
import { confirmMockOrderPayment } from "@/lib/actions/payments";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

const FREE_SHIPPING_THRESHOLD_CENTS = 5000; // RM 50
const FLAT_SHIPPING_CENTS = 800; // RM 8

export function OrderCheckoutClient({
  orderId,
  itemCount,
  amountCents,
  alreadyConfirmed,
}: {
  orderId: string;
  itemCount: number;
  amountCents: number;
  alreadyConfirmed: boolean;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<"form" | "processing" | "done">(
    alreadyConfirmed ? "done" : "form"
  );
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");

  const qualifiesForFreeShipping = amountCents >= FREE_SHIPPING_THRESHOLD_CENTS;
  const shippingCents = qualifiesForFreeShipping ? 0 : FLAT_SHIPPING_CENTS;
  const grandTotalCents = amountCents + shippingCents;

  const handlePay = async () => {
    if (fullName.trim().length < 2) {
      toast.error("Enter your full name");
      return;
    }
    if (address.trim().length < 10) {
      toast.error("Enter a complete delivery address");
      return;
    }

    setStatus("processing");
    try {
      await confirmMockOrderPayment(orderId, { fullName, address });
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
            <CardTitle>
              Order — {itemCount} item{itemCount === 1 ? "" : "s"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center gap-2 text-primary">
              <CheckCircle2 className="size-5" />
              Payment simulated successfully — order confirmed.
            </div>
            <p className="text-lg font-semibold">RM {(grandTotalCents / 100).toFixed(2)}</p>
            <div className="space-y-2">
              <Button className="w-full" onClick={() => router.push(`/account/orders/${orderId}`)}>
                View receipt
              </Button>
              <Button variant="outline" className="w-full" onClick={() => router.push("/account/orders")}>
                View my orders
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
        is generated automatically; only your name and delivery address are
        collected, for the receipt.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Delivery details</CardTitle>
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
              <Label htmlFor="address">Delivery address</Label>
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
                `Pay RM ${(grandTotalCents / 100).toFixed(2)}`
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Order summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="text-muted-foreground">
              {itemCount} item{itemCount === 1 ? "" : "s"}
            </p>
            <Separator />
            <div className="space-y-1">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>RM {(amountCents / 100).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Truck className="size-3.5" />
                  Postage
                </span>
                <span>
                  {qualifiesForFreeShipping ? (
                    <span className="font-medium text-chart-1">FREE</span>
                  ) : (
                    `RM ${(shippingCents / 100).toFixed(2)}`
                  )}
                </span>
              </div>
              {!qualifiesForFreeShipping && (
                <p className="text-xs text-muted-foreground">
                  Spend RM {(FREE_SHIPPING_THRESHOLD_CENTS / 100).toFixed(2)} or more for free
                  postage.
                </p>
              )}
            </div>
            <Separator />
            <div className="flex items-center justify-between font-semibold">
              <span>Total</span>
              <span>RM {(grandTotalCents / 100).toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
