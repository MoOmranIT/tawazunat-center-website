"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function SkeletonMedia({
  src,
  alt,
  aspect = "16 / 10",
  sizes = "40vw",
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  aspect?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const [ready, setReady] = useState(false);

  return (
    <span className={cn("skeleton-media", ready && "is-ready", className)} style={{ aspectRatio: aspect }}>
      <span className="skeleton-pulse" aria-hidden="true" />
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        draggable={false}
        onLoad={() => setReady(true)}
      />
    </span>
  );
}
