"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { toast } from "sonner";
import type { ProductInput } from "@/lib/validation/product";
import { PRODUCT_BRANDS, PRODUCT_CATEGORIES } from "@/lib/validation/product";
import { createProduct, updateProduct } from "@/lib/actions/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface FormValues extends Omit<ProductInput, "images"> {
  images: { url: string }[];
}

export function ProductForm({
  productId,
  defaultValues,
}: {
  productId?: string;
  defaultValues?: Partial<ProductInput>;
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      brand: "Snow Peak",
      category: "Tents",
      description: "",
      priceCents: 10000,
      stock: 10,
      ...defaultValues,
      images: (
        defaultValues?.images ?? ["https://images.unsplash.com/photo-1504280390367-361c6d9f38f4"]
      ).map((url) => ({ url })),
    },
  });
  const {
    fields: imageFields,
    append: appendImage,
    remove: removeImage,
  } = useFieldArray({ control, name: "images" });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    const input: ProductInput = {
      ...values,
      images: values.images.map((i) => i.url).filter(Boolean),
    };

    const result = productId
      ? await updateProduct(productId, input)
      : await createProduct(input);
    setSubmitting(false);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(productId ? "Product updated" : "Product created");
    router.push("/admin/products");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-4">
      <div className="space-y-1">
        <Label htmlFor="name">Name</Label>
        <Input id="name" {...register("name")} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="brand">Brand</Label>
          <select
            id="brand"
            {...register("brand")}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {PRODUCT_BRANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="category">Category</Label>
          <select
            id="category"
            {...register("category")}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {PRODUCT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" rows={4} {...register("description")} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="priceCents">Price (sen)</Label>
          <Input id="priceCents" type="number" {...register("priceCents")} />
          <p className="text-xs text-muted-foreground">e.g. 10000 = RM 100.00</p>
        </div>
        <div className="space-y-1">
          <Label htmlFor="stock">Stock</Label>
          <Input id="stock" type="number" {...register("stock")} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Images</Label>
        {imageFields.map((field, index) => (
          <div key={field.id} className="flex items-center gap-2">
            <Input placeholder="https://..." {...register(`images.${index}.url`)} />
            {imageFields.length > 1 && (
              <Button type="button" variant="ghost" size="sm" onClick={() => removeImage(index)}>
                Remove
              </Button>
            )}
          </div>
        ))}
        {errors.images && (
          <p className="text-sm text-destructive">Add at least one valid image URL</p>
        )}
        <Button type="button" variant="outline" size="sm" onClick={() => appendImage({ url: "" })}>
          Add image
        </Button>
        <p className="text-xs text-muted-foreground">
          The first image is the thumbnail. All images auto-slide on the product page.
        </p>
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : productId ? "Save changes" : "Create product"}
      </Button>
    </form>
  );
}
