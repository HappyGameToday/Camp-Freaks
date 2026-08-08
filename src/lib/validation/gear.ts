import { z } from "zod";

export const GEAR_CATEGORIES = [
  "Tent",
  "Backpack",
  "Stove",
  "Sleeping Bag",
  "Lighting",
  "RV Accessory",
  "Other",
] as const;

export const gearListingSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.enum(GEAR_CATEGORIES),
  dailyRateCents: z.coerce.number().int().min(0),
  pickupCampsiteId: z.string().optional(),
  images: z.array(z.url()).min(1, "Add at least one image"),
});

export type GearListingInput = z.infer<typeof gearListingSchema>;

export const rentalRequestSchema = z
  .object({
    listingId: z.string(),
    startDate: z.string(),
    endDate: z.string(),
  })
  .refine((data) => new Date(data.endDate) > new Date(data.startDate), {
    message: "End date must be after start date",
    path: ["endDate"],
  });

export type RentalRequestInput = z.infer<typeof rentalRequestSchema>;
