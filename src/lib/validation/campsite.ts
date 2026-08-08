import { z } from "zod";

export const campsiteSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  state: z.string().min(2),
  town: z.string().min(2),
  latitude: z.coerce.number().min(-90).max(90),
  longitude: z.coerce.number().min(-180).max(180),
  pricePerNightCents: z.coerce.number().int().min(0),
  maxGuests: z.coerce.number().int().min(1).max(100),
  amenities: z.string(),
  activities: z.string(),
  difficulty: z.enum(["LV1", "LV2", "LV3"]).default("LV1"),
  images: z.array(z.url()).min(1, "Add at least one image"),
  tags: z.array(z.string()).default([]),
});

export type CampsiteInput = z.infer<typeof campsiteSchema>;

export const bookingSchema = z
  .object({
    campsiteId: z.string(),
    checkIn: z.string(),
    checkOut: z.string(),
    guestCount: z.coerce.number().int().min(1),
  })
  .refine((data) => new Date(data.checkOut) > new Date(data.checkIn), {
    message: "Check-out must be after check-in",
    path: ["checkOut"],
  });

export type BookingInput = z.infer<typeof bookingSchema>;
