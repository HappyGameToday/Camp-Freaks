import { Footprints, Mountain, MountainSnow } from "lucide-react";
import type { CampsiteDifficulty } from "@prisma/client";
import { cn } from "@/lib/utils";

// Solid, opaque backgrounds by design — this badge is often overlaid directly on
// campsite photos, and a translucent fill becomes unreadable against busy images.
const CONFIG: Record<
  CampsiteDifficulty,
  { label: string; icon: typeof Footprints; className: string }
> = {
  LV1: {
    label: "Lv1 · Rookie Friendly",
    icon: Footprints,
    className: "bg-emerald-600 text-white border-emerald-700",
  },
  LV2: {
    label: "Lv2 · Intermediate",
    icon: Mountain,
    className: "bg-orange-600 text-white border-orange-700",
  },
  LV3: {
    label: "Lv3 · Professional",
    icon: MountainSnow,
    className: "bg-red-600 text-white border-red-700",
  },
};

export function DifficultyBadge({
  level,
  size = "default",
}: {
  level: CampsiteDifficulty;
  size?: "default" | "lg";
}) {
  const { label, icon: Icon, className } = CONFIG[level];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-semibold shadow-sm",
        size === "lg" ? "px-4 py-2 text-base" : "px-2.5 py-1 text-xs",
        className
      )}
    >
      <Icon className={size === "lg" ? "size-5" : "size-3.5"} />
      {label}
    </span>
  );
}
