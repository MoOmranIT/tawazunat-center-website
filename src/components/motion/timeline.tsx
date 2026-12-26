"use client";

import { animate, type AnimationPlaybackControls, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import Link from "next/link";
import { type PointerEvent as ReactPointerEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { SkeletonMedia } from "@/components/skeleton-media";

export type TimelineEvent = {
  id: string;
  href: string;
  date: string;
  dateLabel: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  meta: string;
};

const GLIDE_SPRING = { stiffness: 120, damping: 24, mass: 1 };
const SIDE_SCALE = 0.78;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function Timeline({ events, label }: { events: TimelineEvent[]; label: string }) {
  const reduce = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState(0);
  const last = Math.max(0, events.length - 1);
  const scroll = useMotionValue(0);
  const glideRef = useRef<AnimationPlaybackControls | null>(null);
  const draggingRef = useRef(false);
  const drag = useRef({ startX: 0, startScroll: 0, moved: false });

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cardWidth = Math.min(380, (width || 800) * ((width || 800) < 640 ? 0.78 : 0.4));
  const step = cardWidth * 0.86;

  const glideTo = useCallback((to: number) => {
    const target = clamp(to, 0, last);
    setActive(target);
    glideRef.current?.stop();
    if (reduce) {
      scroll.set(target);
      return;
    }
    glideRef.current = animate(scroll, target, { type: "spring", ...GLIDE_SPRING });
  }, [last, reduce, scroll]);

  useEffect(() => scroll.on("change", (value) => {
    if (draggingRef.current) setActive(clamp(Math.round(value), 0, last));
  }), [scroll, last]);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if ((event.target as Element).closest("a")) return;
    draggingRef.current = true;
    drag.current = { startX: event.clientX, startScroll: scroll.get(), moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    const dx = event.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    scroll.set(clamp(drag.current.startScroll + dx / step, -0.2, last + 0.2));
  }

  function onPointerUp() {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    glideTo(Math.round(scroll.get()));
  }

  const year = events[active]?.date.slice(0, 4) ?? "2026";

  return (
    <div className="news-timeline-wrap">
      <div
        ref={stageRef}
        className="news-timeline"
        dir="ltr"
        role="region"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            glideTo(active + 1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            glideTo(active - 1);
          } else if (event.key === "Home") {
            event.preventDefault();
            glideTo(0);
          } else if (event.key === "End") {
            event.preventDefault();
            glideTo(last);
          }
        }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onDragStart={(event) => event.preventDefault()}
      >
        <div className="timeline-year" aria-hidden="true">{year}</div>
        {events.map((event, index) => (
          <TimelineCard key={event.id} event={event} index={index} scroll={scroll} cardWidth={cardWidth} active={index === active} />
        ))}
      </div>
      <div className="timeline-nav">
        <button type="button" onClick={() => glideTo(active - 1)} aria-label="الفعالية السابقة">السابق</button>
        <button type="button" onClick={() => glideTo(active + 1)} aria-label="الفعالية التالية">التالي</button>
      </div>
    </div>
  );
}

function TimelineCard({
  event,
  index,
  scroll,
  cardWidth,
  active,
}: {
  event: TimelineEvent;
  index: number;
  scroll: ReturnType<typeof useMotionValue<number>>;
  cardWidth: number;
  active: boolean;
}) {
  const offset = useTransform(scroll, (value) => index - value);
  const x = useTransform(offset, (value) => -value * cardWidth * 0.86);
  const scale = useTransform(offset, (value) => 1 - (1 - SIDE_SCALE) * Math.min(Math.abs(value), 1));
  const zIndex = useTransform(offset, (value) => 20 - Math.round(Math.abs(value) * 4));

  return (
    <motion.article inert={!active} className={`timeline-card${active ? " is-active" : ""}`} style={{ x, scale, zIndex, width: cardWidth, marginLeft: -cardWidth / 2 }} dir="rtl">
      <SkeletonMedia src={event.image} alt={event.imageAlt} aspect="16 / 9" sizes="380px" />
      <p className="timeline-date">{event.dateLabel}</p>
      <h3>{event.title}</h3>
      <p>{event.summary}</p>
      <p className="bio">{event.meta}</p>
      <Link className="text-link" href={event.href}>تفاصيل الفعالية ←</Link>
    </motion.article>
  );
}
