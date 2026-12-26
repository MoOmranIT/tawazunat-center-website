"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";

const SPRING_BAR = { type: "spring" as const, stiffness: 420, damping: 20, mass: 0.5 };
const BARS = 32;
const SPREAD = 2.6;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function snap(value: number, min: number, max: number, step: number) {
  if (!(max > min)) return min;
  if (!(step > 0)) return clamp(value, min, max);
  const snapped = Math.round((value - min) / step) * step + min;
  return clamp(Number(snapped.toFixed(6)), min, max);
}

export function WaveSlider({
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  bars = BARS,
  label,
  valueText,
}: {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  bars?: number;
  label: string;
  valueText?: string;
}) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [dragging, setDragging] = useState(false);
  const percent = max > min ? ((value - min) / (max - min)) * 100 : 0;
  const keys = useMemo(() => Array.from({ length: bars }, (_, i) => `bar-${i}`), [bars]);
  const head = (percent / 100) * (bars - 1);

  function commitFromX(clientX: number) {
    const track = trackRef.current;
    const rect = track?.getBoundingClientRect();
    if (!track || !rect || rect.width === 0) return;
    const rtl = getComputedStyle(track).direction === "rtl";
    const rawRatio = clamp((clientX - rect.left) / rect.width, 0, 1);
    const ratio = rtl ? 1 - rawRatio : rawRatio;
    onValueChange(snap(min + ratio * (max - min), min, max, step));
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    draggingRef.current = true;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    commitFromX(event.clientX);
    trackRef.current?.querySelector("button")?.focus({ preventScroll: true });
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    commitFromX(event.clientX);
  }

  function endDrag() {
    draggingRef.current = false;
    setDragging(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
      || document.documentElement.dir === "rtl";
    const decrease = rtl ? "ArrowRight" : "ArrowLeft";
    const increase = rtl ? "ArrowLeft" : "ArrowRight";
    const map: Record<string, number> = {
      [increase]: value + step,
      ArrowUp: value + step,
      [decrease]: value - step,
      ArrowDown: value - step,
      Home: min,
      End: max,
      PageUp: value + step * 10,
      PageDown: value - step * 10,
    };
    if (event.key in map) {
      event.preventDefault();
      onValueChange(snap(map[event.key], min, max, step));
    }
  }

  return (
    <div
      ref={trackRef}
      className="wave-slider"
      dir="rtl"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {keys.map((key, index) => {
        const distance = Math.abs(index - head);
        const crest = Math.exp(-(distance ** 2) / (2 * SPREAD ** 2));
        const filled = index <= Math.round(head);
        return (
          <motion.span
            key={key}
            className={filled ? "wave-bar is-filled" : "wave-bar"}
            animate={{ scaleY: reduce ? 0.4 : 0.22 + crest * (dragging ? 0.78 : 0.6) }}
            transition={reduce ? { duration: 0 } : { ...SPRING_BAR, delay: Math.min(distance * 0.012, 0.12) }}
          />
        );
      })}
      <button
        type="button"
        className="wave-handle"
        role="slider"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={valueText}
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
      />
    </div>
  );
}
