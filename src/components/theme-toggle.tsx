"use client";

import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { runCircleThemeTransition, themeTransitionBusy } from "@/lib/theme-transition";

const THUMB_SPRING = { type: "spring" as const, stiffness: 800, damping: 80, mass: 4 };

export function ThemeToggle({
  lightLabel,
  darkLabel,
}: {
  lightLabel: string;
  darkLabel: string;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const reduce = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const dark = mounted && resolvedTheme === "dark";
  const squish = pressed && !reduce;

  async function toggle() {
    if (!mounted || themeTransitionBusy()) return;
    const next = dark ? "light" : "dark";
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) {
      setTheme(next);
      return;
    }
    await runCircleThemeTransition({ next, origin: rect, setTheme });
  }

  return (
    <motion.button
      ref={buttonRef}
      className={`theme-toggle${dark ? " is-dark" : ""}`}
      type="button"
      onClick={() => {
        void toggle();
      }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      aria-label={dark ? `التبديل إلى الوضع ${lightLabel}` : `التبديل إلى الوضع ${darkLabel}`}
      aria-pressed={dark}
    >
      <motion.span
        className="theme-toggle-sun"
        layout
        animate={reduce ? undefined : { scaleX: squish ? 1.08 : 1, scaleY: squish ? 0.86 : 1 }}
        transition={reduce ? { duration: 0 } : THUMB_SPRING}
      >
        <Sun size={16} aria-hidden="true" />
      </motion.span>
      <motion.span
        className="theme-toggle-moon"
        layout
        animate={reduce ? undefined : { scaleX: squish ? 1.08 : 1, scaleY: squish ? 0.86 : 1 }}
        transition={reduce ? { duration: 0 } : THUMB_SPRING}
      >
        <Moon size={16} aria-hidden="true" />
      </motion.span>
    </motion.button>
  );
}
