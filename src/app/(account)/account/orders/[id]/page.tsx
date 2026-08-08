import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PrintButton } from "@/components/account/print-button";

const PAYMENT_STATUS_LABELS: Record<string, string> = {
  UNPAID: "Unpaid",
  SIMULATED_SUCCESS: "Paid (simulated)",
  STRIPE_SUCCESS: "Paid",
  FAILED: "Failed",
  REFUNDED: "Refunded",
};

export default async function OrderReceiptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();

  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: { include: { product: true } }, payment: true },
  });

  if (!order || order.userId !== user.id) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 print:py-0">
      <div className="mb-6 flex items-center justify-between print:hidden">
        <Link
          href="/account/orders"
          className="flex items-center gap-1 text-sm font-medium hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to my orders
        </Link>
        <PrintButton />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-xl">
            Order Receipt
            <Badge variant="outline">{order.status}</Badge>
          </CardTitle>
          <p className="text-xs text-muted-foreground">Order ID: {order.id}</p>
        </CardHeader>
        <CardContent className="space-y-6 text-sm">
          <div>
            <p className="text-muted-foreground">Ordered on</p>
            <p className="font-medium">{order.createdAt.toLocaleString()}</p>
          </div>

          <Separator />

          <div className="space-y-2">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <span>
                  {item.quantity}× {item.product.name}
                </span>
                <span className="text-muted-foreground">
                  RM {((item.unitPriceCents * item.quantity) / 100).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <Separator />

          <div className="space-y-1">
            <div className="flex items-center justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>RM {(order.totalCents / 100).toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-muted-foreground">
              <span>Postage</span>
              <span>
                {!order.payment || order.payment.shippingCents === 0 ? (
                  <span className="font-medium text-chart-1">FREE</span>
                ) : (
                  `RM ${(order.payment.shippingCents / 100).toFixed(2)}`
                )}
              </span>
            </div>
            <div className="flex items-center justify-between text-base font-semibold">
              <span>Total</span>
              <span>
                RM {((order.totalCents + (order.payment?.shippingCents ?? 0)) / 100).toFixed(2)}
              </span>
            </div>
          </div>

          <Separator />

          <div>
            <p className="mb-1 font-medium">Payment</p>
            {order.payment ? (
              <div className="space-y-1 text-muted-foreground">
                <p>
                  Status:{" "}
                  <span className="font-medium text-foreground">
                    {PAYMENT_STATUS_LABELS[order.payment.status] ?? order.payment.status}
                  </span>
                </p>
                <p>Provider: {order.payment.provider}</p>
                {order.payment.cardBrand && order.payment.cardLast4 && (
                  <p>
                    Payment method: {order.payment.cardBrand} ···· {order.payment.cardLast4}
                  </p>
                )}
                {order.payment.simulatedNote && <p>{order.payment.simulatedNote}</p>}
              </div>
            ) : (
              <p className="text-muted-foreground">No payment recorded yet.</p>
            )}
          </div>

          {order.payment?.buyerName && (
            <>
              <Separator />
              <div>
                <p className="mb-1 font-medium">Delivered to</p>
                <p className="text-muted-foreground">{order.payment.buyerName}</p>
                <p className="whitespace-pre-line text-muted-foreground">
                  {order.payment.buyerAddress}
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
