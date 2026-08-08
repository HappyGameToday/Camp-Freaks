import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PRODUCT_BRANDS, PRODUCT_CATEGORIES } from "@/lib/validation/product";
import type { Prisma } from "@prisma/client";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ brand?: string; category?: string }>;
}) {
  const { brand, category } = await searchParams;

  const where: Prisma.ProductWhereInput = {
    isActive: true,
    ...(brand ? { brand } : {}),
    ...(category ? { category } : {}),
  };

  const products = await prisma.product.findMany({
    where,
    include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">Shop</h1>
      <p className="mb-8 text-muted-foreground">
        Camping gear from well-known outdoor brands. {products.length} product
        {products.length === 1 ? "" : "s"} available.
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        <Link
          href={category ? `/shop?category=${encodeURIComponent(category)}` : "/shop"}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
            !brand ? "bg-primary text-primary-foreground" : "hover:bg-muted"
          }`}
        >
          All brands
        </Link>
        {PRODUCT_BRANDS.map((b) => (
          <Link
            key={b}
            href={`/shop?brand=${encodeURIComponent(b)}${category ? `&category=${encodeURIComponent(category)}` : ""}`}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              brand === b ? "bg-primary text-primary-foreground" : "hover:bg-muted"
            }`}
          >
            {b}
          </Link>
        ))}
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href={brand ? `/shop?brand=${encodeURIComponent(brand)}` : "/shop"}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
            !category ? "bg-secondary" : "hover:bg-muted"
          }`}
        >
          All categories
        </Link>
        {PRODUCT_CATEGORIES.map((c) => (
          <Link
            key={c}
            href={`/shop?category=${encodeURIComponent(c)}${brand ? `&brand=${encodeURIComponent(brand)}` : ""}`}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              category === c ? "bg-secondary" : "hover:bg-muted"
            }`}
          >
            {c}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <p className="text-center text-muted-foreground">No products match your filters.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <Link key={p.id} href={`/shop/${p.id}`}>
              <Card className="h-full overflow-hidden pt-0 transition-shadow hover:shadow-md">
                {p.images[0] && (
                  <div
                    className="h-44 w-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${p.images[0].url})` }}
                  />
                )}
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">
                    {p.brand}
                  </Badge>
                  <CardTitle className="text-base">{p.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold text-primary">
                    RM {(p.priceCents / 100).toFixed(2)}
                  </p>
                  {p.stock === 0 && (
                    <p className="text-xs text-destructive">Out of stock</p>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
