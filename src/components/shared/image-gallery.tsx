"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ImageGallery({
  images,
  alt,
  heightClassName = "h-72",
  intervalMs = 4000,
  className,
}: {
  images: string[];
  alt: string;
  heightClassName?: string;
  intervalMs?: number;
  className?: string;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [images.length, intervalMs, active]);

  if (images.length === 0) {
    return <div className={cn("rounded-xl bg-muted", heightClassName, className)} />;
  }

  return (
    <div className={className}>
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "w-full rounded-xl bg-cover bg-center transition-all duration-500",
          heightClassName
        )}
        style={{ backgroundImage: `url(${images[active]})` }}
      />
      {images.length > 1 && (
        <div className="mt-2 flex gap-2 overflow-x-auto">
          {images.map((url, i) => (
            <button
              key={url + i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1} of ${images.length}`}
              aria-current={i === active}
              className={cn(
                "h-14 w-20 shrink-0 rounded-md bg-cover bg-center ring-2 ring-offset-2 ring-offset-background transition",
                i === active ? "ring-primary" : "ring-transparent hover:ring-muted-foreground/30"
              )}
              style={{ backgroundImage: `url(${url})` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
