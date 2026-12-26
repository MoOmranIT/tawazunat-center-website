"use client";

import { MediaViewer } from "@/components/motion/media-viewer";

type MediaItem = {
  slug: string;
  title: { ar: string };
  subtitle: { ar: string };
  image: string;
  imageAlt: { ar: string };
  durationLabel: { ar: string };
  videoSrc: string | null;
};

export function VisualsGallery({ items }: { items: MediaItem[] }) {
  return (
    <MediaViewer
      label="مكتبة المرئيات"
      items={items.map((item) => ({
        kind: "video" as const,
        id: item.slug,
        title: item.title.ar,
        caption: item.subtitle.ar,
        poster: item.image,
        posterAlt: item.imageAlt.ar,
        videoSrc: item.videoSrc,
        duration: item.durationLabel.ar,
        width: 1600,
        height: 900,
      }))}
    />
  );
}
