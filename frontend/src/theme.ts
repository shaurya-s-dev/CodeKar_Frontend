import { useState, useRef, useLayoutEffect, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

export type DayPhase = "sunrise" | "day" | "sunset" | "night";

export function phaseForHour(hour: number): DayPhase {
  const h = ((hour % 24) + 24) % 24;
  if (h >= 5 && h < 8) return "sunrise";
  if (h >= 8 && h < 17) return "day";
  if (h >= 17 && h < 19) return "sunset";
  return "night";
}

function stored(key: string) {
  try {
    return localStorage.getItem("codekar:" + key);
  } catch {
    return null;
  }
}

const initialClock = phaseForHour(new Date().getHours());
const savedOverride = stored("theme");
let activeTheme: "dark" | "light" =
  savedOverride === "light"
    ? "light"
    : savedOverride === "dark"
      ? "dark"
      : initialClock === "night"
        ? "dark"
        : "light";
let activePhase: DayPhase =
  savedOverride === "light"
    ? initialClock === "night"
      ? "day"
      : initialClock
    : savedOverride === "dark"
      ? "night"
      : initialClock;

const listeners = new Set<() => void>();

function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useActiveTheme() {
  return useSyncExternalStore(subscribeTheme, () => activeTheme);
}

export function useCityPhase() {
  return useSyncExternalStore(subscribeTheme, () => activePhase);
}

export function useTheme() {
  const theme = useActiveTheme();
  const phase = useCityPhase();
  const [animate, setAnimate] = useState(() => stored("dissolve") !== "false");
  const busy = useRef(false);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.phase = phase;
    try {
      localStorage.setItem("codekar:dissolve", String(animate));
    } catch {
      /* Preferences still apply to the current tab. */
    }
  }, [theme, phase, animate]);

  async function toggle(button: HTMLElement) {
    if (busy.current) return;
    const change = () => {
      activeTheme = activeTheme === "light" ? "dark" : "light";
      activePhase =
        activeTheme === "dark"
          ? "night"
          : phaseForHour(new Date().getHours()) === "night"
            ? "day"
            : phaseForHour(new Date().getHours());
      try {
        localStorage.setItem("codekar:theme", activeTheme);
      } catch {
        /* Keep override for this tab. */
      }
      listeners.forEach((listener) => listener());
    };
    if (
      !animate ||
      !document.startViewTransition ||
      !CSS.supports('clip-path: path("M0 0Z")') ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      change();
      return;
    }
    busy.current = true;
    const frames = pixelFrames(button.getBoundingClientRect());
    const transition = document.startViewTransition(() => flushSync(change));
    try {
      await transition.ready;
      document.documentElement.animate(frames, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)",
      });
    } catch {
      /* A background tab may skip the animation. */
    } finally {
      try {
        await transition.finished;
      } finally {
        busy.current = false;
      }
    }
  }
  return [theme, toggle, animate, setAnimate] as const;
}

// Reveal the new snapshot in square tiles. Merge adjacent tiles into one
// rectangle per run so each frame needs only one clip and no DOM elements.
function pixelFrames(button: DOMRect) {
  const width = innerWidth,
    height = innerHeight;
  const size = Math.max(18, Math.ceil(Math.max(width, height) / 52));
  const x = button.left + button.width / 2,
    y = button.top + button.height / 2;
  const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  const frames = 26;
  const rows = Array.from({ length: Math.ceil(height / size) }, (_, row) =>
    Array.from({ length: Math.ceil(width / size) }, (_, col) => {
      const distance = Math.hypot(
        (col + 0.5) * size - x,
        (row + 0.5) * size - y,
      );
      return Math.min(1, (0.74 * distance) / radius + 0.26 * Math.random());
    }),
  );
  return Array.from({ length: frames + 1 }, (_, frame) => {
    let path = "M0 0Z";
    rows.forEach((row, r) => {
      let start = -1;
      for (let c = 0; c <= row.length; c++) {
        if (c < row.length && row[c] <= frame / frames) {
          if (start < 0) start = c;
        } else if (start >= 0) {
          path +=
            "M" +
            start * size +
            " " +
            r * size +
            "H" +
            c * size +
            "v" +
            size +
            "H" +
            start * size +
            "Z";
          start = -1;
        }
      }
    });
    return { clipPath: 'path("' + path + '")', easing: "steps(1, end)" };
  });
}
