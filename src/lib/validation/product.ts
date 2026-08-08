import { z } from "zod";

export const PRODUCT_BRANDS = [
  "Snow Peak",
  "The North Face",
  "Coleman",
  "MSR",
  "Osprey",
  "Black Diamond",
  "Nemo",
] as const;

export const PRODUCT_CATEGORIES = [
  "Tents",
  "Sleeping Bags",
  "Backpacks",
  "Cookware",
  "Lighting",
  "Footwear",
] as const;

export const productSchema = z.object({
  name: z.string().min(3),
  brand: z.enum(PRODUCT_BRANDS),
  category: z.enum(PRODUCT_CATEGORIES),
  description: z.string().min(10),
  priceCents: z.coerce.number().int().min(0),
  stock: z.coerce.number().int().min(0),
  images: z.array(z.url()).min(1, "Add at least one image"),
});

export type ProductInput = z.infer<typeof productSchema>;
