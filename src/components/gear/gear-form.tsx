"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { toast } from "sonner";
import type { GearListingInput } from "@/lib/validation/gear";
import { GEAR_CATEGORIES } from "@/lib/validation/gear";
import { createGearListing, updateGearListing } from "@/lib/actions/gear";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface FormValues extends Omit<GearListingInput, "images"> {
  images: { url: string }[];
}

export function GearForm({
  listingId,
  defaultValues,
  campsites,
}: {
  listingId?: string;
  defaultValues?: Partial<GearListingInput>;
  campsites: { id: string; name: string }[];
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
      title: "",
      description: "",
      category: "Tent",
      dailyRateCents: 2000,
      pickupCampsiteId: "",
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
    const input: GearListingInput = {
      ...values,
      images: values.images.map((i) => i.url).filter(Boolean),
    };

    const result = listingId
      ? await updateGearListing(listingId, input)
      : await createGearListing(input);
    setSubmitting(false);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(listingId ? "Listing updated" : "Listing created");
    router.push("/lender/listings");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-4">
      <div className="space-y-1">
        <Label htmlFor="title">Title</Label>
        <Input id="title" {...register("title")} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" rows={4} {...register("description")} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="category">Category</Label>
          <select
            id="category"
            {...register("category")}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {GEAR_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="dailyRateCents">Daily rate (sen)</Label>
          <Input id="dailyRateCents" type="number" {...register("dailyRateCents")} />
          <p className="text-xs text-muted-foreground">e.g. 2000 = RM 20.00</p>
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="pickupCampsiteId">Pickup campsite</Label>
        <select
          id="pickupCampsiteId"
          {...register("pickupCampsiteId")}
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">No specific campsite — arrange pickup directly</option>
          {campsites.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">
          Gear is handed over in person — renters collect it at this campsite rather than
          having it shipped.
        </p>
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
          The first image is the thumbnail. All images auto-slide on the listing page.
        </p>
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : listingId ? "Save changes" : "Create listing"}
      </Button>
    </form>
  );
}
