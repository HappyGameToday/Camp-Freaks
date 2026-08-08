"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/shop/cart-context";

export function CartIcon() {
  const { totalItems } = useCart();

  return (
    <Button variant="ghost" size="icon" asChild className="relative">
      <Link href="/cart" aria-label="Cart">
        <ShoppingCart className="size-5" />
        {totalItems > 0 && (
          <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-accent-foreground">
            {totalItems > 9 ? "9+" : totalItems}
          </span>
        )}
      </Link>
    </Button>
  );
}
