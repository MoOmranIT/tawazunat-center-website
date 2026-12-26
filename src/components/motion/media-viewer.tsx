"use client";

import Link from "next/link";
import { Maximize2, Play } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SkeletonMedia } from "@/components/skeleton-media";

export type ViewerImageItem = {
  kind: "image";
  id: string;
  title: string;
  caption: string;
  poster: string;
  posterAlt: string;
  width: number;
  height: number;
};

export type ViewerVideoItem = {
  kind: "video";
  id: string;
  title: string;
  caption: string;
  duration: string;
  poster: string;
  posterAlt: string;
  videoSrc: string | null;
  width: number;
  height: number;
};

export type ViewerItem = ViewerImageItem | ViewerVideoItem;

const SPRING_LAYOUT = { type: "spring" as const, stiffness: 380, damping: 34, mass: 0.8 };

function isVideo(item: ViewerItem): item is ViewerVideoItem {
  return item.kind === "video";
}

function LazyVideo({
  src,
  poster,
  title,
}: {
  src: string;
  poster: string;
  title: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.src = src;
    const play = node.play();
    if (play) play.catch(() => undefined);
    return () => {
      node.pause();
      node.removeAttribute("src");
      node.load();
    };
  }, [src]);

  if (error) {
    return <p className="viewer-error" role="status">تعذر تشغيل التسجيل.</p>;
  }

  return (
    <video
      ref={ref}
      controls
      playsInline
      poster={poster}
      preload="none"
      aria-label={title}
      onError={() => setError(true)}
    />
  );
}

export function MediaViewer({ items, label }: { items: ViewerItem[]; label: string }) {
  const groupId = useId();
  const reduce = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const index = items.findIndex((item) => item.id === openId);
  const current = index >= 0 ? items[index] : null;

  useEffect(() => {
    setMounted(true);
  }, []);

  function releasePlayback() {
    setPlaying(false);
  }

  function close() {
    releasePlayback();
    setZoom(false);
    setPan({ x: 0, y: 0 });
    setOpenId(null);
    triggerRef.current?.focus();
  }

  function step(delta: number) {
    if (index < 0) return;
    releasePlayback();
    setZoom(false);
    setPan({ x: 0, y: 0 });
    const next = (index + delta + items.length) % items.length;
    setOpenId(items[next].id);
  }

  useEffect(() => {
    if (!openId) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setPlaying(false);
        setZoom(false);
        setPan({ x: 0, y: 0 });
        setOpenId(null);
        triggerRef.current?.focus();
      }
      if (event.target instanceof HTMLVideoElement) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        const currentIndex = items.findIndex((item) => item.id === openId);
        if (currentIndex < 0) return;
        const delta = event.key === "ArrowLeft" ? 1 : -1;
        setPlaying(false);
        setZoom(false);
        setPan({ x: 0, y: 0 });
        setOpenId(items[(currentIndex + delta + items.length) % items.length].id);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [openId, items]);

  return (
    <LayoutGroup id={groupId}>
      <div className="media-viewer" aria-label={label}>
        <div className="media-grid">
          {items.map((item) => (
            <article className="media-card" key={item.id}>
              <button
                type="button"
                className="media-open"
                aria-haspopup="dialog"
                aria-expanded={item.id === openId}
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setOpenId(item.id);
                  setPlaying(false);
                  setZoom(false);
                }}
              >
                <motion.span
                  className="media-open-media"
                  layoutId={reduce ? undefined : `${groupId}-${item.id}`}
                  transition={SPRING_LAYOUT}
                >
                  <SkeletonMedia src={item.poster} alt="" aspect="16 / 9" sizes="(max-width: 720px) 92vw, 45vw" />
                </motion.span>
                <span className="latin" aria-hidden="true">TAWAZUNAT MEDIA</span>
                <span className="play" aria-hidden="true">
                  {isVideo(item) ? <Play size={16} fill="currentColor" /> : <Maximize2 size={16} />}
                </span>
                <span className="body">
                  <strong>{item.title}</strong>
                  <span>{item.caption}</span>
                  <small>{isVideo(item) ? item.duration : item.caption}</small>
                </span>
              </button>
            </article>
          ))}
        </div>
        {mounted && createPortal(
          <AnimatePresence>
            {current ? (
              <motion.div
                className="viewer-overlay"
                role="dialog"
                aria-modal="true"
                aria-label={current.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.18 }}
              >
                <button type="button" className="viewer-backdrop" aria-label="إغلاق العارض" onClick={close} />
                <div className="viewer-shell">
                  <div className="viewer-toolbar">
                    <span dir="ltr">{index + 1} / {items.length}</span>
                    {!isVideo(current) || !playing ? (
                      <>
                        <button type="button" onClick={() => setZoom((value) => !value)}>{zoom ? "تصغير" : "تكبير"}</button>
                      </>
                    ) : null}
                    <button ref={closeRef} type="button" onClick={close}>إغلاق</button>
                  </div>
                  <motion.div
                    className="viewer-stage"
                    layoutId={reduce ? undefined : `${groupId}-${current.id}`}
                    transition={SPRING_LAYOUT}
                    onPointerDown={(event) => {
                      if (zoom || playing) return;
                      swipe.current = { x: event.clientX, y: event.clientY };
                    }}
                    onPointerUp={(event) => {
                      const start = swipe.current;
                      swipe.current = null;
                      if (!start || zoom || playing) return;
                      const dx = event.clientX - start.x;
                      const dy = event.clientY - start.y;
                      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                        step(dx < 0 ? 1 : -1);
                      }
                    }}
                  >
                    {isVideo(current) && playing && current.videoSrc ? (
                      <LazyVideo src={current.videoSrc} poster={current.poster} title={current.title} />
                    ) : (
                      <>
                        <div
                          className={`viewer-image${zoom ? " is-zoomed" : ""}`}
                          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom ? 2 : 1})` }}
                          onPointerDown={(event) => {
                            if (!zoom) return;
                            const origin = { x: event.clientX - pan.x, y: event.clientY - pan.y };
                            const move = (next: PointerEvent) => {
                              setPan({ x: next.clientX - origin.x, y: next.clientY - origin.y });
                            };
                            const stop = () => {
                              window.removeEventListener("pointermove", move);
                              window.removeEventListener("pointerup", stop);
                            };
                            window.addEventListener("pointermove", move);
                            window.addEventListener("pointerup", stop);
                          }}
                        >
                          {/* Native image keeps the file's aspect ratio in the viewer. */}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={current.poster} alt={current.posterAlt} />
                        </div>
                        {isVideo(current) && current.videoSrc ? (
                          <button type="button" className="viewer-play" onClick={() => setPlaying(true)}>
                            تشغيل الفيديو
                          </button>
                        ) : null}
                      </>
                    )}
                  </motion.div>
                  <p className="viewer-caption">{current.title} · {current.caption}</p>
                  <Link className="text-link" href={`/visuals/${current.id}`}>تفاصيل المادة ←</Link>
                  {isVideo(current) && !current.videoSrc ? <p className="bio">التسجيل سيُتاح لاحقاً</p> : null}
                  <div className="viewer-nav">
                    <button type="button" onClick={() => step(-1)}>السابق</button>
                    <button type="button" onClick={() => step(1)}>التالي</button>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>,
          document.body,
        )}
      </div>
    </LayoutGroup>
  );
}
