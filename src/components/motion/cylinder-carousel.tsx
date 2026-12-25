"use client";

import {
  animate,
  type AnimationPlaybackControls,
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import {
  Children,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
  type WheelEvent as ReactWheelEvent,
} from "react";

const GLIDE_SPRING = { stiffness: 40, damping: 20, mass: 3 };
const FLICK_MOMENTUM = 0.45;
const MAX_FLICK_ITEMS = 6;

function CarouselCard({
  scroll,
  index,
  count,
  gap,
  edgeOffset,
  minScale,
  arc,
  halfWidth,
  itemWidth,
  itemHeight,
  children,
}: {
  scroll: MotionValue<number>;
  index: number;
  count: number;
  gap: number;
  edgeOffset: number;
  minScale: number;
  arc: number;
  halfWidth: number;
  itemWidth: number;
  itemHeight: number;
  children: ReactNode;
}) {
  const offset = useTransform(scroll, (s) => {
    let o = index - s;
    o -= Math.round(o / count) * count;
    return o;
  });
  const x = useTransform(offset, (o) => o * gap);
  const scale = useTransform(offset, (o) => {
    const t = Math.min(Math.abs(o) / edgeOffset, 1.3);
    return 1 - (1 - minScale) * t;
  });
  const y = useTransform(x, (px) => {
    const t = px / halfWidth;
    return -(arc * (0.5 - t * t));
  });
  const visibility = useTransform(x, (px) => (Math.abs(px) > halfWidth + itemWidth ? "hidden" : "visible"));

  return (
    <motion.div
      className="cylinder-card"
      style={{
        x,
        y,
        scale,
        visibility,
        width: itemWidth,
        height: itemHeight,
        marginLeft: -itemWidth / 2,
        marginTop: -itemHeight / 2,
      }}
    >
      {children}
    </motion.div>
  );
}

export function CylinderCarousel({
  children,
  itemWidth = 210,
  visibleItems = 5,
  minScale = 0.62,
  dragSpeed = 1.35,
  autoRotate = false,
  className,
}: {
  children: ReactNode;
  itemWidth?: number;
  visibleItems?: number;
  minScale?: number;
  dragSpeed?: number;
  autoRotate?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const items = Children.toArray(children);
  const count = items.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stageWidth = width || 800;
  const halfWidth = stageWidth / 2;
  const edgeOffset = (visibleItems + 1) / 2;
  const desktop = stageWidth >= 640;
  const size = desktop
    ? Math.min(itemWidth, (stageWidth * 0.96) / Math.min(visibleItems, 4.1))
    : Math.min(240, stageWidth * 0.62);
  const height = Math.round(size * (4 / 3));
  const gap = desktop ? stageWidth / (visibleItems - 0.15) : stageWidth / 2.2;
  const arc = size * 0.18;
  const scroll = useMotionValue(0);
  const glideRef = useRef<AnimationPlaybackControls | null>(null);
  const draggingRef = useRef(false);
  const drag = useRef({ startX: 0, startScroll: 0, lastX: 0, lastT: 0, prevX: 0, prevT: 0 });

  const stopGlide = useCallback(() => {
    glideRef.current?.stop();
    glideRef.current = null;
  }, []);

  const glideTo = useCallback(
    (to: number, velocity: number) => {
      stopGlide();
      if (reduce) {
        scroll.set(to);
        return;
      }
      glideRef.current = animate(scroll, to, { type: "spring", ...GLIDE_SPRING, velocity, restDelta: 0.001, restSpeed: 0.005 });
    },
    [scroll, stopGlide, reduce],
  );

  const settle = useCallback(
    (velocity: number) => {
      const projected = scroll.get() + Math.max(-MAX_FLICK_ITEMS, Math.min(MAX_FLICK_ITEMS, velocity * FLICK_MOMENTUM));
      glideTo(Math.round(projected), velocity);
    },
    [scroll, glideTo],
  );

  const onPointerDown = useCallback((event: ReactPointerEvent) => {
    event.preventDefault();
    stopGlide();
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    const now = performance.now();
    drag.current = { startX: event.clientX, startScroll: scroll.get(), lastX: event.clientX, lastT: now, prevX: event.clientX, prevT: now };
  }, [scroll, stopGlide]);

  const onPointerMove = useCallback((event: ReactPointerEvent) => {
    if (!draggingRef.current) return;
    const d = drag.current;
    scroll.set(d.startScroll - ((event.clientX - d.startX) * dragSpeed) / gap);
    d.prevX = d.lastX;
    d.prevT = d.lastT;
    d.lastX = event.clientX;
    d.lastT = performance.now();
  }, [scroll, gap, dragSpeed]);

  const onPointerUp = useCallback((event: ReactPointerEvent) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    event.currentTarget.releasePointerCapture(event.pointerId);
    const d = drag.current;
    const dt = d.lastT - d.prevT;
    const vpx = dt > 0 ? (d.lastX - d.prevX) / dt : 0;
    settle((-vpx * dragSpeed * 1000) / gap);
  }, [settle, gap, dragSpeed]);

  const rollBy = useCallback((dir: number) => {
    glideTo(Math.round(scroll.get()) + dir, scroll.getVelocity());
  }, [scroll, glideTo]);

  const wheelSettleRef = useRef<number | undefined>(undefined);
  const onWheel = useCallback((event: ReactWheelEvent) => {
    stopGlide();
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    scroll.set(scroll.get() + delta / gap);
    if (wheelSettleRef.current) window.clearTimeout(wheelSettleRef.current);
    wheelSettleRef.current = window.setTimeout(() => settle(scroll.getVelocity()), 140);
  }, [scroll, gap, settle, stopGlide]);

  useEffect(() => () => {
    window.clearTimeout(wheelSettleRef.current);
    stopGlide();
  }, [stopGlide]);

  useEffect(() => {
    if (!autoRotate || reduce || count === 0) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!draggingRef.current && !glideRef.current) scroll.set(scroll.get() + 0.35 * dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoRotate, reduce, count, scroll]);

  return (
    <div
      ref={stageRef}
      className={`cylinder-carousel${className ? ` ${className}` : ""}`}
      dir="ltr"
      role="application"
      aria-roledescription="عرض أسطواني"
      aria-label="أغلفة الإصدارات المختارة"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          rollBy(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          rollBy(-1);
        }
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={onWheel}
      style={{ height: height + 72 }}
    >
      {items.map((item, index) => (
        <CarouselCard
          key={index}
          scroll={scroll}
          index={index}
          count={count}
          gap={gap}
          edgeOffset={edgeOffset}
          minScale={minScale}
          arc={arc}
          halfWidth={halfWidth}
          itemWidth={size}
          itemHeight={height}
        >
          {item}
        </CarouselCard>
      ))}
    </div>
  );
}
