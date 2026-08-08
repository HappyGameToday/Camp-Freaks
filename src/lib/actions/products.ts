"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/require-role";
import { productSchema, type ProductInput } from "@/lib/validation/product";

export type ActionResult =
  | { success: true; id: string }
  | { success: false; error: string };

export async function createProduct(input: ProductInput): Promise<ActionResult> {
  await requireRole("ADMIN");
  const parsed = productSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { images, ...data } = parsed.data;

  const product = await prisma.product.create({
    data: {
      ...data,
      images: { create: images.map((url, sortOrder) => ({ url, sortOrder })) },
    },
  });

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return { success: true, id: product.id };
}

export async function updateProduct(id: string, input: ProductInput): Promise<ActionResult> {
  await requireRole("ADMIN");
  const parsed = productSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }
  const { images, ...data } = parsed.data;

  await prisma.productImage.deleteMany({ where: { productId: id } });
  await prisma.product.update({
    where: { id },
    data: {
      ...data,
      images: { create: images.map((url, sortOrder) => ({ url, sortOrder })) },
    },
  });

  revalidatePath("/shop");
  revalidatePath(`/shop/${id}`);
  revalidatePath("/admin/products");
  return { success: true, id };
}

export async function setProductActive(id: string, isActive: boolean) {
  await requireRole("ADMIN");
  await prisma.product.update({ where: { id }, data: { isActive } });
  revalidatePath("/shop");
  revalidatePath("/admin/products");
}
