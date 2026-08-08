import { notFound } from "next/navigation";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { OrderCheckoutClient } from "@/app/checkout/simulated/order/[orderId]/client";

export default async function OrderCheckoutPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const user = await requireUser();

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { include: { product: true } }, payment: true },
  });

  if (!order || order.userId !== user.id) notFound();

  return (
    <OrderCheckoutClient
      orderId={order.id}
      itemCount={order.items.reduce((sum, i) => sum + i.quantity, 0)}
      amountCents={order.totalCents}
      alreadyConfirmed={order.status === "PAID"}
    />
  );
}
