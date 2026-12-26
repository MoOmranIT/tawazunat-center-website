type ThemeName = "light" | "dark";

type ViewTransitionLike = {
  finished: Promise<void>;
};

let running = false;

function applyThemeClass(theme: ThemeName) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

export function themeTransitionBusy() {
  return running;
}

export async function runCircleThemeTransition({
  next,
  origin,
  setTheme,
}: {
  next: ThemeName;
  origin: DOMRect;
  setTheme: (theme: ThemeName) => void;
}) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const startViewTransition = (
    document as Document & {
      startViewTransition?: (callback: () => void) => ViewTransitionLike;
    }
  ).startViewTransition;

  if (reduce || typeof startViewTransition !== "function") {
    applyThemeClass(next);
    setTheme(next);
    return;
  }

  if (running) return;
  running = true;

  const x = origin.left + origin.width / 2;
  const y = origin.top + origin.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  const root = document.documentElement;
  root.style.setProperty("--theme-vt-x", `${x}px`);
  root.style.setProperty("--theme-vt-y", `${y}px`);
  root.style.setProperty("--theme-vt-r", `${Math.ceil(radius)}px`);
  root.dataset.themeVt = "circle";

  try {
    const transition = startViewTransition.call(document, () => {
      applyThemeClass(next);
      setTheme(next);
    });
    await transition.finished;
  } finally {
    delete root.dataset.themeVt;
    running = false;
  }
}
