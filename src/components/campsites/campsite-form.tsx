"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { toast } from "sonner";
import type { CampsiteInput } from "@/lib/validation/campsite";
import { createCampsite, updateCampsite } from "@/lib/actions/campsites";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const MALAYSIAN_STATES = [
  "Johor",
  "Kedah",
  "Kelantan",
  "Melaka",
  "Negeri Sembilan",
  "Pahang",
  "Perak",
  "Perlis",
  "Pulau Pinang",
  "Sabah",
  "Sarawak",
  "Selangor",
  "Terengganu",
];

interface FormValues extends Omit<CampsiteInput, "images" | "tags"> {
  tagsCsv?: string;
  images: { url: string }[];
}

export function CampsiteForm({
  campsiteId,
  defaultValues,
}: {
  campsiteId?: string;
  defaultValues?: Partial<CampsiteInput> & { tagsCsv?: string };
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
      description: "",
      state: "Pahang",
      town: "",
      latitude: 3.7,
      longitude: 102.4,
      pricePerNightCents: 5000,
      maxGuests: 4,
      amenities: "toilet,water",
      activities: "",
      difficulty: "LV1",
      tagsCsv: "",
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
    const { tagsCsv, images, ...rest } = values;
    const tags = (tagsCsv ?? "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const input: CampsiteInput = {
      ...rest,
      tags,
      images: images.map((i) => i.url).filter(Boolean),
    };

    const result = campsiteId
      ? await updateCampsite(campsiteId, input)
      : await createCampsite(input);

    setSubmitting(false);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(campsiteId ? "Campsite updated" : "Campsite created");
    router.push("/host/campsites");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-4">
      <div className="space-y-1">
        <Label htmlFor="name">Name</Label>
        <Input id="name" {...register("name")} />
        {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
      </div>

      <div className="space-y-1">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" rows={4} {...register("description")} />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="state">State</Label>
          <select
            id="state"
            {...register("state")}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {MALAYSIAN_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="town">Town</Label>
          <Input id="town" {...register("town")} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="latitude">Latitude</Label>
          <Input id="latitude" type="number" step="any" {...register("latitude")} />
        </div>
        <div className="space-y-1">
          <Label htmlFor="longitude">Longitude</Label>
          <Input id="longitude" type="number" step="any" {...register("longitude")} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="pricePerNightCents">Price/night (sen)</Label>
          <Input id="pricePerNightCents" type="number" {...register("pricePerNightCents")} />
          <p className="text-xs text-muted-foreground">e.g. 5000 = RM 50.00</p>
        </div>
        <div className="space-y-1">
          <Label htmlFor="maxGuests">Max guests</Label>
          <Input id="maxGuests" type="number" {...register("maxGuests")} />
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="difficulty">Difficulty tier</Label>
        <select
          id="difficulty"
          {...register("difficulty")}
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="LV1">Lv1 — Rookie-friendly</option>
          <option value="LV2">Lv2 — Intermediate</option>
          <option value="LV3">Lv3 — Professional</option>
        </select>
        <p className="text-xs text-muted-foreground">
          Campers below this camping skill level can view but not book this campsite.
        </p>
      </div>

      <div className="space-y-1">
        <Label htmlFor="amenities">Amenities (comma-separated)</Label>
        <Input id="amenities" {...register("amenities")} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="activities">Activities (comma-separated)</Label>
        <Input id="activities" placeholder="hiking, swimming, fishing" {...register("activities")} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="tagsCsv">Tags (comma-separated)</Label>
        <Input id="tagsCsv" placeholder="RV-friendly, Beginner, Waterfall" {...register("tagsCsv")} />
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
          The first image is the cover/thumbnail. All images auto-slide on the campsite page.
        </p>
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : campsiteId ? "Save changes" : "Create campsite"}
      </Button>
    </form>
  );
}
