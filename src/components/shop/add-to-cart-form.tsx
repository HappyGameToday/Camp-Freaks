"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/components/shop/cart-context";

export function AddToCartForm({
  productId,
  name,
  brand,
  priceCents,
  imageUrl,
  stock,
}: {
  productId: string;
  name: string;
  brand: string;
  priceCents: number;
  imageUrl: string;
  stock: number;
}) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (stock === 0) {
    return <p className="text-sm text-muted-foreground">This item is currently out of stock.</p>;
  }

  const handleAdd = () => {
    addItem({ productId, name, brand, priceCents, imageUrl }, quantity);
    toast.success(`${name} added to cart`);
  };

  return (
    <div className="flex items-end gap-3">
      <div className="space-y-1">
        <label htmlFor="quantity" className="text-xs text-muted-foreground">
          Quantity
        </label>
        <Input
          id="quantity"
          type="number"
          min={1}
          max={stock}
          value={quantity}
          onChange={(e) => setQuantity(Math.min(stock, Math.max(1, Number(e.target.value))))}
          className="w-20"
        />
      </div>
      <Button onClick={handleAdd}>Add to cart</Button>
    </div>
  );
}
