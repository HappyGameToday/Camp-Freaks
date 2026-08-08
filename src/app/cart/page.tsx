"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/components/shop/cart-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { createOrderFromCart } from "@/lib/actions/shop";

export default function CartPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, totalCents, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setSubmitting(true);
    const result = await createOrderFromCart(
      items.map((i) => ({ productId: i.productId, quantity: i.quantity }))
    );
    setSubmitting(false);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    clearCart();
    router.push(result.checkoutUrl);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">Your Cart</h1>

      {items.length === 0 ? (
        <div className="text-center text-muted-foreground">
          <p className="mb-4">Your cart is empty.</p>
          <Button asChild>
            <Link href="/shop">Browse the shop</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.productId}>
              <CardContent className="flex items-center gap-4 py-4">
                {item.imageUrl && (
                  <div
                    className="size-16 shrink-0 rounded-md bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.imageUrl})` }}
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.brand}</p>
                  <p className="text-sm">RM {(item.priceCents / 100).toFixed(2)} each</p>
                </div>
                <Input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.productId, Number(e.target.value))}
                  className="w-20"
                />
                <p className="w-24 text-right font-semibold">
                  RM {((item.priceCents * item.quantity) / 100).toFixed(2)}
                </p>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(item.productId)}
                  aria-label="Remove item"
                >
                  <Trash2 className="size-4" />
                </Button>
              </CardContent>
            </Card>
          ))}

          <div className="flex items-center justify-between border-t pt-4">
            <p className="text-lg font-semibold">Total: RM {(totalCents / 100).toFixed(2)}</p>
            <Button onClick={handleCheckout} disabled={submitting}>
              {submitting ? "Processing..." : "Checkout"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
