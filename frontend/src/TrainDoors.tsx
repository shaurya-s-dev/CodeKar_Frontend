import { useEffect, useRef, useState } from "react";

export function TrainDoors({ route, label }: { route: string; label: string }) {
  const prev = useRef(route);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (prev.current === route) return;
    prev.current = route;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive(true);
    const timer = window.setTimeout(() => setActive(false), 420);
    return () => clearTimeout(timer);
  }, [route]);

  if (!active) return null;
  return (
    <div className="train-doors" aria-hidden="true">
      <div className="door left" />
      <div className="door right" />
      <span className="door-sign">{label}</span>
    </div>
  );
}
