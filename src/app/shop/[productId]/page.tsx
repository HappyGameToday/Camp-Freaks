import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AddToCartForm } from "@/components/shop/add-to-cart-form";
import { ImageGallery } from "@/components/shared/image-gallery";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;

  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  });

  if (!product || !product.isActive) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-8 lg:grid-cols-2">
        {product.images.length > 0 && (
          <ImageGallery
            images={product.images.map((i) => i.url)}
            alt={product.name}
            heightClassName="h-96"
          />
        )}

        <div>
          <Badge variant="secondary" className="mb-2">
            {product.brand}
          </Badge>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{product.category}</p>
          <p className="mt-4 text-2xl font-semibold text-primary">
            RM {(product.priceCents / 100).toFixed(2)}
          </p>
          <p className="mt-6 whitespace-pre-line leading-relaxed">{product.description}</p>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-base">
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AddToCartForm
                productId={product.id}
                name={product.name}
                brand={product.brand}
                priceCents={product.priceCents}
                imageUrl={product.images[0]?.url ?? ""}
                stock={product.stock}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
