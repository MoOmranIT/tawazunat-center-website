"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { SkeletonMedia } from "@/components/skeleton-media";

export type SliderItem = {
  href: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  kicker: string;
  meta?: string;
};

export function ContentSlider({
  label,
  items,
  listingHref,
  listingLabel,
  variant = "news",
}: {
  label: string;
  items: SliderItem[];
  listingHref: string;
  listingLabel: string;
  variant?: "news" | "media";
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const regionId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const swipe = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const holdRef = useRef(false);
  const userPausedRef = useRef(false);
  const reduceRef = useRef(Boolean(reduce));
  const countRef = useRef(items.length);
  const scheduleRef = useRef<() => void>(() => {});
  const clearTimerRef = useRef<() => void>(() => {});
  const count = items.length;
  const current = items[index] ?? items[0];

  countRef.current = count;
  userPausedRef.current = userPaused;
  reduceRef.current = Boolean(reduce);

  useEffect(() => {
    function clearTimer() {
      if (timerRef.current == null) return;
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    function schedule() {
      clearTimer();
      if (reduceRef.current || userPausedRef.current || holdRef.current || countRef.current < 2) return;
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        if (reduceRef.current || userPausedRef.current || holdRef.current || countRef.current < 2) return;
        setIndex((value) => (value + 1) % countRef.current);
        schedule();
      }, 7000);
    }

    scheduleRef.current = schedule;
    clearTimerRef.current = clearTimer;
    schedule();
    return () => clearTimer();
  }, [count, reduce, userPaused]);

  useEffect(() => {
    const resume = () => {
      if (!holdRef.current) return;
      holdRef.current = false;
      scheduleRef.current();
    };
    window.addEventListener("pointerup", resume);
    window.addEventListener("pointercancel", resume);
    return () => {
      window.removeEventListener("pointerup", resume);
      window.removeEventListener("pointercancel", resume);
    };
  }, []);

  function schedule() {
    scheduleRef.current();
  }

  function clearTimer() {
    clearTimerRef.current();
  }

  if (!current) return null;

  function go(delta: number) {
    setIndex((value) => (value + delta + countRef.current) % countRef.current);
    schedule();
  }

  function beginHold(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    holdRef.current = true;
    clearTimer();
  }

  function endHold() {
    if (!holdRef.current) return;
    holdRef.current = false;
    schedule();
  }

  return (
    <section
      ref={rootRef}
      className={`content-slider home-editorial home-editorial-${variant}`}
      role="region"
      aria-roledescription="شريط متحرك"
      aria-labelledby={regionId}
      data-slide-index={index}
      onPointerDown={beginHold}
      onPointerUp={endHold}
      onPointerCancel={endHold}
    >
      <div className="content-slider-head">
        <h2 className="sec-title" id={regionId}>{label}</h2>
        <div className="home-editorial-tools">
          <button
            type="button"
            className="home-editorial-pause"
            aria-pressed={userPaused || Boolean(reduce)}
            onClick={() => setUserPaused((value) => !value)}
          >
            {userPaused || reduce ? "تشغيل العرض" : "إيقاف العرض"}
          </button>
          <Link className="text-link" href={listingHref}>{listingLabel} ←</Link>
        </div>
      </div>
      <div
        className="content-slider-stage"
        aria-live="polite"
        onPointerDown={(event) => {
          swipe.current = event.clientX;
        }}
        onPointerUp={(event) => {
          const start = swipe.current;
          swipe.current = null;
          if (start == null) return;
          const dx = event.clientX - start;
          if (Math.abs(dx) < 48) return;
          go(dx < 0 ? 1 : -1);
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.href}
            className="home-editorial-slide"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link className="content-slider-card" href={current.href}>
              <SkeletonMedia
                src={current.image}
                alt={current.imageAlt}
                aspect={variant === "media" ? "16 / 9" : "16 / 10"}
                sizes="(max-width: 900px) 92vw, 1180px"
              />
              {variant === "media" ? (
                <span className="home-media-flag" aria-hidden="true">
                  <Play size={14} fill="currentColor" />
                </span>
              ) : null}
              <span className="content-slider-copy">
                <span className="kicker">{current.kicker}</span>
                {current.meta ? <span className="home-editorial-meta">{current.meta}</span> : null}
                <strong>{current.title}</strong>
                <span>{current.summary}</span>
              </span>
            </Link>
          </motion.div>
        </AnimatePresence>
        <div className="content-slider-controls">
          <button type="button" className="slider-nav" onClick={() => go(-1)} aria-label="العنصر السابق">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <div className="slider-dots" role="group" aria-label={label}>
            {items.map((item, itemIndex) => (
              <button
                key={item.href}
                type="button"
                aria-pressed={itemIndex === index}
                aria-label={item.title}
                className={itemIndex === index ? "is-active" : undefined}
                onClick={() => {
                  setIndex(itemIndex);
                  schedule();
                }}
              />
            ))}
          </div>
          <button type="button" className="slider-nav" onClick={() => go(1)} aria-label="العنصر التالي">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
