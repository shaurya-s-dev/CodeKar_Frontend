import { useState, useRef, useLayoutEffect, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

function stored(key: string) {
  try {
    return localStorage.getItem("codekar:" + key);
  } catch {
    return null;
  }
}

let activeTheme: "dark" | "light" =
  stored("theme") === "light" ? "light" : "dark";
const listeners = new Set<() => void>();

function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useActiveTheme() {
  return useSyncExternalStore(subscribeTheme, () => activeTheme);
}

export function useTheme() {
  const theme = useActiveTheme();
  const [animate, setAnimate] = useState(() => stored("dissolve") !== "false");
  const busy = useRef(false);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("codekar:theme", theme);
      localStorage.setItem("codekar:dissolve", String(animate));
    } catch {
      /* Preferences still apply to the current tab. */
    }
  }, [theme, animate]);

  async function toggle(button: HTMLElement) {
    if (busy.current) return;
    const change = () => {
      activeTheme = activeTheme === "light" ? "dark" : "light";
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
