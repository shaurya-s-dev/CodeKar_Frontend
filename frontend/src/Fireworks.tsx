import { useEffect, useRef } from "react";

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  life: number;
};

const palette = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];

export function Fireworks({
  trigger,
  paused,
}: {
  trigger: number;
  paused: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!trigger || paused) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const sparks: Spark[] = [];
    const bursts = 5;
    for (let b = 0; b < bursts; b++) {
      const cx = canvas.width * (0.2 + 0.6 * Math.random());
      const cy = canvas.height * (0.18 + 0.35 * Math.random());
      const color = palette[b % palette.length];
      for (let i = 0; i < 24; i++) {
        const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.2;
        const speed = 2.2 + Math.random() * 4.2;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1,
          color,
          life: 1 + b * 0.14,
        });
      }
    }

    let frame = 0;
    let last = performance.now();
    function step(now: number) {
      if (paused || reduced.matches) {
        ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      let alive = false;
      for (const s of sparks) {
        if (s.life > 1) {
          s.life -= dt;
          alive = true;
          continue;
        }
        if (s.life <= 0) continue;
        alive = true;
        s.x += s.vx * 60 * dt;
        s.y += s.vy * 60 * dt;
        s.vy += 4.5 * dt;
        s.life -= dt * 0.72;
        ctx!.globalAlpha = Math.max(0, Math.min(1, s.life));
        ctx!.fillStyle = s.color;
        ctx!.fillRect(Math.round(s.x / 3) * 3, Math.round(s.y / 3) * 3, 4, 4);
      }
      ctx!.globalAlpha = 1;
      if (alive) frame = requestAnimationFrame(step);
      else ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
    }

    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [trigger, paused]);

  if (!trigger || paused) return null;
  return (
    <canvas
      ref={canvasRef}
      className="fireworks"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 60,
      }}
    />
  );
}
