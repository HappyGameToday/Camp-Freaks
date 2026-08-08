"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { toast } from "sonner";
import { Loader2, Upload, X } from "lucide-react";
import type { CampExperienceInput } from "@/lib/validation/experience";
import { createCampExperience } from "@/lib/actions/experiences";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface FormValues extends Omit<CampExperienceInput, "images"> {
  images: { url: string }[];
}

async function uploadFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: formData });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Upload failed");
  return data.url as string;
}

export function ExperienceForm({
  campsites,
  defaultCampsiteId,
}: {
  campsites: { id: string; name: string }[];
  defaultCampsiteId?: string;
}) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: "",
      story: "",
      experienceDate: new Date().toISOString().slice(0, 10),
      campsiteId: defaultCampsiteId ?? "",
      images: [],
    },
  });
  const { fields: imageFields, append: appendImage, remove: removeImage } = useFieldArray({
    control,
    name: "images",
  });

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const url = await uploadFile(file);
        appendImage({ url });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const onSubmit = async (values: FormValues) => {
    if (values.images.length === 0) {
      toast.error("Add at least one photo");
      return;
    }
    setSubmitting(true);
    const input: CampExperienceInput = {
      ...values,
      campsiteId: values.campsiteId || undefined,
      images: values.images.map((i) => i.url),
    };
    const result = await createCampExperience(input);
    setSubmitting(false);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success("Showcase added");
    router.push("/account/level-up");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-4">
      <div className="space-y-1">
        <Label htmlFor="title">Trip title</Label>
        <Input id="title" placeholder="Weekend at Bukit Larut" {...register("title")} />
        {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
      </div>

      <div className="space-y-1">
        <Label htmlFor="story">Your story</Label>
        <Textarea
          id="story"
          rows={5}
          placeholder="What did you do, what did you learn, anything worth sharing with other campers?"
          {...register("story")}
        />
        {errors.story && <p className="text-sm text-destructive">{errors.story.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="experienceDate">Trip date</Label>
          <Input id="experienceDate" type="date" {...register("experienceDate")} />
          {errors.experienceDate && (
            <p className="text-sm text-destructive">{errors.experienceDate.message}</p>
          )}
        </div>
        <div className="space-y-1">
          <Label htmlFor="campsiteId">Campsite (optional)</Label>
          <select
            id="campsiteId"
            {...register("campsiteId")}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">Not linked to a campsite</option>
            {campsites.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Photos</Label>
        {imageFields.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {imageFields.map((field, index) => (
              <div key={field.id} className="relative aspect-square overflow-hidden rounded-md border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={field.url} alt="" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute right-1 top-1 rounded-full bg-background/80 p-1"
                  aria-label="Remove photo"
                >
                  <X className="size-3" />
                </button>
              </div>
            ))}
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={(e) => handleFilesSelected(e.target.files)}
          className="hidden"
          id="photo-upload"
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
        >
          {uploading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Upload className="size-4" />
          )}
          {uploading ? "Uploading..." : "Add photos"}
        </Button>
        {errors.images && <p className="text-sm text-destructive">{errors.images.message}</p>}
      </div>

      <Button type="submit" disabled={submitting || uploading}>
        {submitting ? "Saving..." : "Add showcase"}
      </Button>
    </form>
  );
}
