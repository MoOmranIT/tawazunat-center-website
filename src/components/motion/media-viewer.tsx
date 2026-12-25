"use client";

import { Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SkeletonMedia } from "@/components/skeleton-media";

export type ViewerItem = {
  id: string;
  title: string;
  caption: string;
  poster: string;
  posterAlt: string;
  videoSrc: string | null;
};

export function MediaViewer({ items, label }: { items: ViewerItem[]; label: string }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [zoom, setZoom] = useState(1);
  const reduce = useReducedMotion();
  const index = items.findIndex((item) => item.id === openId);
  const current = index >= 0 ? items[index] : null;

  useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenId(null);
        setPlaying(false);
        setZoom(1);
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        const delta = event.key === "ArrowLeft" ? 1 : -1;
        const next = (index + delta + items.length) % items.length;
        setOpenId(items[next].id);
        setPlaying(false);
        setZoom(1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, index, items]);

  function close() {
    setOpenId(null);
    setPlaying(false);
    setZoom(1);
  }

  function step(delta: number) {
    if (index < 0) return;
    const next = (index + delta + items.length) % items.length;
    setOpenId(items[next].id);
    setPlaying(false);
    setZoom(1);
  }

  return (
    <div className="media-viewer" aria-label={label}>
      <div className="media-grid">
        {items.map((item) => (
          <article className="media-card" key={item.id}>
            <button type="button" className="media-open" onClick={() => { setOpenId(item.id); setPlaying(false); }} aria-label={`فتح ${item.title}`}>
              <SkeletonMedia src={item.poster} alt={item.posterAlt} aspect="16 / 10" sizes="30vw" />
              <span className="shade" />
              <span className="play" aria-hidden="true"><Play size={16} fill="currentColor" /></span>
              <span className="body">
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
              </span>
            </button>
          </article>
        ))}
      </div>
      {typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {current ? (
                <motion.div
                  className="viewer-backdrop"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={close}
                >
                  <motion.div
                    className="viewer-dialog"
                    role="dialog"
                    aria-modal="true"
                    aria-label={current.title}
                    initial={reduce ? false : { scale: 0.96, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={(event) => event.stopPropagation()}
                  >
                    <div className="viewer-toolbar">
                      <span>{index + 1} / {items.length}</span>
                      <button type="button" onClick={() => setZoom((value) => Math.min(2.4, value + 0.2))}>تكبير</button>
                      <button type="button" onClick={() => setZoom((value) => Math.max(1, value - 0.2))}>تصغير</button>
                      <button type="button" onClick={close}>إغلاق</button>
                    </div>
                    <div className="viewer-stage" style={{ transform: `scale(${zoom})` }}>
                      {playing && current.videoSrc ? (
                        <video key={current.videoSrc} src={current.videoSrc} controls autoPlay playsInline poster={current.poster} />
                      ) : (
                        <>
                          <SkeletonMedia src={current.poster} alt={current.posterAlt} aspect="16 / 10" sizes="90vw" />
                          <button
                            type="button"
                            className="viewer-play"
                            onClick={() => setPlaying(true)}
                          >
                            {current.videoSrc ? "تشغيل الفيديو" : "التسجيل سيُتاح لاحقاً"}
                          </button>
                        </>
                      )}
                    </div>
                    <p className="viewer-caption">{current.title} · {current.caption}</p>
                    {!current.videoSrc && playing ? (
                      <p className="note">لا يوجد ملف فيديو بعد. عند إضافة الرابط في نموذج المحتوى سيُحمَّل بعد الضغط على التشغيل فقط.</p>
                    ) : null}
                    <div className="viewer-nav">
                      <button type="button" onClick={() => step(-1)}>السابق</button>
                      <button type="button" onClick={() => step(1)}>التالي</button>
                    </div>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </div>
  );
}
