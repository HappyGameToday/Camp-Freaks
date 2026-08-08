import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/shop/product-form";
import type { ProductInput } from "@/lib/validation/product";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  });
  if (!product) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit {product.name}</h1>
      <ProductForm
        productId={product.id}
        defaultValues={{
          name: product.name,
          brand: product.brand as ProductInput["brand"],
          category: product.category as ProductInput["category"],
          description: product.description,
          priceCents: product.priceCents,
          stock: product.stock,
          images: product.images.map((i) => i.url),
        }}
      />
    </div>
  );
}
