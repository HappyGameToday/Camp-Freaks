"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import type { MapCampsite } from "@/components/campsites/campsite-map";

const CampsiteMap = dynamic(
  () => import("@/components/campsites/campsite-map").then((mod) => mod.CampsiteMap),
  { ssr: false, loading: () => <Skeleton className="h-full w-full" /> }
);

export function CampsiteMapLoader({ campsites }: { campsites: MapCampsite[] }) {
  return <CampsiteMap campsites={campsites} />;
}
