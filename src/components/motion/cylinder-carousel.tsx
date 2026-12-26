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
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type WheelEvent as ReactWheelEvent,
} from "react";

const GLIDE_SPRING = { stiffness: 40, damping: 20, mass: 3 };
const FLICK_MOMENTUM = 0.45;
const MAX_FLICK_ITEMS = 6;
const THETA_EDGE = (72 * Math.PI) / 180;
const THETA_CLAMP = (95 * Math.PI) / 180;
const DRAG_LOCK_PX = 8;
const COVER_ASPECT = 4 / 3;

function CarouselCard({
  scroll,
  index,
  count,
  alpha,
  k,
  projection,
  gap,
  edgeOffset,
  minScale,
  convex,
  arc,
  halfWidth,
  itemWidth,
  itemHeight,
  children,
}: {
  scroll: MotionValue<number>;
  index: number;
  count: number;
  alpha: number;
  k: number;
  projection: number;
  gap: number;
  edgeOffset: number;
  minScale: number;
  convex: boolean;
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
  const x = useTransform(offset, (o) => {
    if (convex) return o * gap;
    const th = Math.max(-THETA_CLAMP, Math.min(THETA_CLAMP, o * alpha));
    return (projection * Math.sin(th)) / (Math.cos(th) + k);
  });
  const scale = useTransform(offset, (o) => {
    const t = Math.min(Math.abs(o) / edgeOffset, THETA_CLAMP / THETA_EDGE);
    return convex ? 1 - (1 - minScale) * t : minScale + (1 - minScale) * t;
  });
  const y = useTransform(x, (px) => {
    const t = px / halfWidth;
    const valley = arc * (0.5 - t * t);
    return convex ? -valley : valley;
  });
  const zIndex = useTransform(offset, (o) => Math.round((1 - Math.min(Math.abs(o), 4) / 4) * 20));
  const visibility = useTransform(x, (px) => (Math.abs(px) > halfWidth + itemWidth ? "hidden" : "visible"));

  return (
    <motion.div
      className="cylinder-card"
      style={{
        x,
        y,
        scale,
        zIndex,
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
  itemSize,
  itemWidth,
  visibleItems = 5,
  variant = "convex",
  minScale = 0.62,
  dragSpeed = 1.35,
  arc: arcProp,
  snap = true,
  autoRotate = false,
  autoRotateSpeed = 0.4,
  defaultIndex = 0,
  onIndexChange,
  height,
  className,
}: {
  children: ReactNode;
  itemSize?: number;
  itemWidth?: number;
  visibleItems?: number;
  variant?: "concave" | "convex";
  minScale?: number;
  dragSpeed?: number;
  arc?: number;
  snap?: boolean;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  height?: number;
  className?: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const items = Children.toArray(children);
  const count = items.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setWidth(el.getBoundingClientRect().width);
    measure();
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const requestedSize = itemSize ?? itemWidth ?? 210;
  const stageWidth = width || 1280;
  const halfWidth = stageWidth / 2;
  const edgeOffset = (visibleItems + 1) / 2;
  const convex = variant === "convex";
  const desktop = stageWidth >= 640;
  const cardGap = desktop ? 14 : 12;
  const size = !width
    ? requestedSize
    : desktop
      ? Math.min(requestedSize, Math.floor(stageWidth * 0.28))
      : Math.min(requestedSize, Math.floor(stageWidth * 0.52));
  const itemHeight = Math.round(size * COVER_ASPECT);
  const neighborScale = convex
    ? 1 - (1 - minScale) * (1 / edgeOffset)
    : minScale + (1 - minScale) * (1 / edgeOffset);
  const gap = convex
    ? size * (1 + neighborScale) / 2 + cardGap
    : stageWidth / (visibleItems + 1);
  const arc = arcProp ?? size * 0.18;
  const alpha = THETA_EDGE / edgeOffset;
  const perspectiveK = Math.max(0.2, (minScale - Math.cos(THETA_EDGE)) / (1 - minScale));
  const projection = (halfWidth * (Math.cos(THETA_EDGE) + perspectiveK)) / Math.sin(THETA_EDGE);
  const stageHeight = height ?? itemHeight + Math.round(arc) + 56;

  const scroll = useMotionValue(defaultIndex);
  const indexRef = useRef(defaultIndex);
  const glideRef = useRef<AnimationPlaybackControls | null>(null);
  const draggingRef = useRef(false);
  const suppressClickRef = useRef(false);
  const drag = useRef({
    pointerId: -1,
    startX: 0,
    startY: 0,
    startScroll: 0,
    lastX: 0,
    lastT: 0,
    prevX: 0,
    prevT: 0,
    locked: false,
    axis: "none" as "none" | "x" | "y",
  });

  useEffect(() => {
    if (count === 0) return;
    const unsub = scroll.on("change", (value) => {
      const idx = ((Math.round(value) % count) + count) % count;
      if (idx !== indexRef.current) {
        indexRef.current = idx;
        onIndexChange?.(idx);
      }
    });
    return unsub;
  }, [scroll, count, onIndexChange]);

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
      glideRef.current = animate(scroll, to, {
        type: "spring",
        ...GLIDE_SPRING,
        velocity,
        restDelta: 0.001,
        restSpeed: 0.005,
      });
    },
    [scroll, stopGlide, reduce],
  );

  const settle = useCallback(
    (velocity: number) => {
      const projected = scroll.get() + Math.max(-MAX_FLICK_ITEMS, Math.min(MAX_FLICK_ITEMS, velocity * FLICK_MOMENTUM));
      glideTo(snap ? Math.round(projected) : projected, velocity);
    },
    [scroll, snap, glideTo],
  );

  const onPointerDown = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    stopGlide();
    suppressClickRef.current = false;
    draggingRef.current = false;
    draggingRef.current = false;
    const now = performance.now();
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startScroll: scroll.get(),
      lastX: event.clientX,
      lastT: now,
      prevX: event.clientX,
      prevT: now,
      locked: false,
      axis: "none",
    };
  }, [scroll, stopGlide]);

  const onPointerMove = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d.pointerId !== event.pointerId || d.axis === "y") return;
    const dx = event.clientX - d.startX;
    const dy = event.clientY - d.startY;
    if (!d.locked) {
      if (Math.abs(dx) < DRAG_LOCK_PX && Math.abs(dy) < DRAG_LOCK_PX) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        d.axis = "y";
        return;
      }
      d.axis = "x";
      d.locked = true;
      draggingRef.current = true;
      suppressClickRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (d.axis !== "x") return;
    event.preventDefault();
    scroll.set(d.startScroll - (dx * dragSpeed) / gap);
    d.prevX = d.lastX;
    d.prevT = d.lastT;
    d.lastX = event.clientX;
    d.lastT = performance.now();
  }, [scroll, gap, dragSpeed]);

  const endDrag = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d.pointerId !== event.pointerId) return;
    const wasDragging = draggingRef.current && d.axis === "x";
    draggingRef.current = false;
    d.pointerId = -1;
    d.locked = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (!wasDragging) return;
    const dt = d.lastT - d.prevT;
    const vpx = dt > 0 ? (d.lastX - d.prevX) / dt : 0;
    settle((-vpx * dragSpeed * 1000) / gap);
  }, [settle, gap, dragSpeed]);

  const rollBy = useCallback((dir: number) => {
    glideTo(Math.round(scroll.get()) + dir, scroll.getVelocity());
  }, [scroll, glideTo]);

  const wheelSettleRef = useRef<number | undefined>(undefined);
  const onWheel = useCallback((event: ReactWheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    stopGlide();
    scroll.set(scroll.get() + event.deltaX / gap);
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
      if (!draggingRef.current && !glideRef.current) scroll.set(scroll.get() + autoRotateSpeed * dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoRotate, autoRotateSpeed, reduce, count, scroll]);

  const onKeyDown = useCallback((event: ReactKeyboardEvent<HTMLDivElement>) => {
    const rtl = document.documentElement.dir === "rtl" || document.body.dir === "rtl";
    if (event.key === "ArrowRight") {
      event.preventDefault();
      rollBy(rtl ? -1 : 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      rollBy(rtl ? 1 : -1);
    }
  }, [rollBy]);

  if (!count) return null;

  return (
    <div
      ref={stageRef}
      className={`cylinder-carousel${className ? ` ${className}` : ""}`}
      dir="ltr"
      role="application"
      aria-roledescription="عرض أسطواني"
      aria-label="أغلفة الإصدارات المختارة"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onWheel={onWheel}
      onClickCapture={(event) => {
        if (!suppressClickRef.current) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClickRef.current = false;
      }}
      style={{ height: stageHeight }}
    >
      {items.map((item, index) => (
        <CarouselCard
          key={index}
          scroll={scroll}
          index={index}
          count={count}
          alpha={alpha}
          k={perspectiveK}
          projection={projection}
          gap={gap}
          edgeOffset={edgeOffset}
          minScale={minScale}
          convex={convex}
          arc={arc}
          halfWidth={halfWidth}
          itemWidth={size}
          itemHeight={itemHeight}
        >
          {item}
        </CarouselCard>
      ))}
    </div>
  );
}
