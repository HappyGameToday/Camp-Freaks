"use server";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/require-role";
import { getPaymentProvider } from "@/lib/payments";

export interface CartItemInput {
  productId: string;
  quantity: number;
}

export type CreateOrderResult =
  | { success: true; checkoutUrl: string }
  | { success: false; error: string };

export async function createOrderFromCart(cartItems: CartItemInput[]): Promise<CreateOrderResult> {
  const user = await requireUser();

  if (cartItems.length === 0) {
    return { success: false, error: "Your cart is empty" };
  }

  try {
    const order = await prisma.$transaction(async (tx) => {
      const productIds = cartItems.map((i) => i.productId);
      const products = await tx.product.findMany({ where: { id: { in: productIds } } });
      const productMap = new Map(products.map((p) => [p.id, p]));

      let totalCents = 0;
      const orderItemsData: {
        productId: string;
        quantity: number;
        unitPriceCents: number;
      }[] = [];

      for (const item of cartItems) {
        const product = productMap.get(item.productId);
        if (!product || !product.isActive) {
          throw new Error(`A product in your cart is no longer available`);
        }
        if (item.quantity > product.stock) {
          throw new Error(`Only ${product.stock} left in stock for ${product.name}`);
        }
        totalCents += product.priceCents * item.quantity;
        orderItemsData.push({
          productId: product.id,
          quantity: item.quantity,
          unitPriceCents: product.priceCents,
        });
      }

      const createdOrder = await tx.order.create({
        data: {
          userId: user.id,
          totalCents,
          status: "PENDING",
          items: { create: orderItemsData },
        },
      });

      for (const item of orderItemsData) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return createdOrder;
    });

    const provider = getPaymentProvider();
    const session = await provider.createCheckoutSession({
      referenceId: order.id,
      referenceType: "order",
      amountCents: order.totalCents,
      description: `Camp Freaks order (${cartItems.length} item${cartItems.length === 1 ? "" : "s"})`,
    });

    return { success: true, checkoutUrl: session.url };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Could not create order",
    };
  }
}
