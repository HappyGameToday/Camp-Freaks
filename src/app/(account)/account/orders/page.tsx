import Link from "next/link";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function MyOrdersPage() {
  const user = await requireUser();
  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { items: { include: { product: true } }, payment: true },
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">My Orders</h1>
      {orders.length === 0 ? (
        <p className="text-muted-foreground">
          No orders yet. Browse the shop to make your first purchase.
        </p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link key={order.id} href={`/account/orders/${order.id}`}>
              <Card className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-base">
                    Order #{order.id.slice(-8)}
                    <Badge variant="outline">{order.status}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <ul className="mb-2 space-y-1">
                    {order.items.map((item) => (
                      <li key={item.id}>
                        {item.quantity}× {item.product.name} — RM{" "}
                        {((item.unitPriceCents * item.quantity) / 100).toFixed(2)}
                      </li>
                    ))}
                  </ul>
                  <p>
                    Total: RM {(order.totalCents / 100).toFixed(2)} ·{" "}
                    {order.payment ? order.payment.status : "UNPAID"}
                  </p>
                  <p className="mt-1 text-xs">{order.createdAt.toLocaleDateString()}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
