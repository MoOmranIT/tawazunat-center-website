"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const SPRING_BAR = { type: "spring" as const, stiffness: 420, damping: 20, mass: 0.5 };
const BARS = 32;
const SPREAD = 2.6;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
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
  const [dragging, setDragging] = useState(false);
  const percent = max > min ? ((value - min) / (max - min)) * 100 : 0;
  const keys = useMemo(() => Array.from({ length: bars }, (_, i) => `bar-${i}`), [bars]);
  const head = (percent / 100) * (bars - 1);

  function commitFromX(clientX: number) {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    const raw = min + ratio * (max - min);
    const snapped = Math.round((raw - min) / step) * step + min;
    onValueChange(clamp(snapped, min, max));
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    commitFromX(event.clientX);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    commitFromX(event.clientX);
  }

  function endDrag() {
    setDragging(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const map: Record<string, number> = {
      ArrowRight: value + step,
      ArrowUp: value + step,
      ArrowLeft: value - step,
      ArrowDown: value - step,
      Home: min,
      End: max,
    };
    if (event.key in map) {
      event.preventDefault();
      onValueChange(clamp(map[event.key], min, max));
    }
  }

  return (
    <div
      ref={trackRef}
      className="wave-slider"
      dir="ltr"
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
        onKeyDown={onKeyDown}
      />
    </div>
  );
}
