"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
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
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useLayoutEffect(() => {
    const img = rootRef.current?.querySelector("img");
    if (img?.complete && img.naturalWidth > 0) setReady(true);
  }, [src]);

  const showSkeleton = !ready && !failed;

  return (
    <span
      ref={rootRef}
      className={cn("skeleton-media", ready && "is-ready", failed && "is-failed", className)}
      style={{ aspectRatio: aspect }}
    >
      <AnimatePresence initial={false}>
        {showSkeleton ? (
          <motion.span
            key="skeleton"
            className="skeleton-pulse"
            aria-hidden="true"
            initial={false}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.28 }}
          />
        ) : null}
      </AnimatePresence>
      {failed ? (
        <span className="skeleton-error" role="img" aria-label={alt || "تعذر تحميل الصورة"}>
          تعذر تحميل الصورة
        </span>
      ) : (
        <motion.span
          className="skeleton-media-frame"
          initial={false}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: reduce ? 0 : 0.32 }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            draggable={false}
            onLoad={() => setReady(true)}
            onError={() => {
              setFailed(true);
              setReady(true);
            }}
          />
        </motion.span>
      )}
    </span>
  );
}
