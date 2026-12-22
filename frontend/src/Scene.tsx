import { useEffect, useRef, useState } from "react";
import { animate } from "./skyline.js";
import { useActiveTheme } from "./theme";
const stops = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"],
];
export function Scene({
  home,
  paused,
  toggle,
}: {
  home: boolean;
  paused: boolean;
  toggle: () => void;
}) {
  const theme = useActiveTheme();
  const canvas = useRef<HTMLCanvasElement>(null);
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  const [arrival, setArrival] = useState(0);
  const [slug, title, difficulty] = stops[arrival % stops.length];
  useEffect(() => {
    const scene = animate(canvas.current!, home, setArrival);
    animation.current = scene;
    return () => {
      scene.dispose();
      animation.current = null;
    };
  }, [home]);
  useEffect(() => animation.current?.pause(paused), [paused]);

  const label = paused ? "Play animation" : "Pause animation";
  return (
    <>
      <div className="city" aria-hidden="true">
        <img
          className={theme === "light" ? "day" : "night"}
          src={
            theme === "light"
              ? "assets/sunrise.webp"
              : "assets/midnight-clean.webp"
          }
          alt=""
          fetchPriority="high"
        />
        {home && <span className="robot-gaze" />}
        <canvas ref={canvas} id="world" width="1672" height="941" />
      </div>
      {home && (
        <a href={"#problem/" + slug} className="departure">
          <span key={arrival}>
            Next stop: {title} · {difficulty}
          </span>
        </a>
      )}
      <button
        type="button"
        id="motion-toggle"
        aria-label={label}
        title={label}
        onClick={toggle}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </>
  );
}
const prompts = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case.",
];
export function Motivation({ paused }: { paused: boolean }) {
  const [index, set] = useState(0);
  const [fade, hide] = useState(false);
  useEffect(() => {
    if (paused) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let timeout: number;
    const timer = window.setInterval(() => {
      if (document.hidden || media.matches) return;
      hide(true);
      timeout = window.setTimeout(() => {
        if (!media.matches) set((i) => (i + 1) % prompts.length);
        hide(false);
      }, 260);
    }, 6500);
    return () => {
      clearInterval(timer);
      clearTimeout(timeout);
      hide(false);
    };
  }, [paused]);
  return (
    <b id="motivation" style={{ opacity: fade ? 0 : 1 }}>
      {prompts[index]}
    </b>
  );
}
