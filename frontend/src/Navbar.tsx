import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Palette } from "./Palette";
import { useTheme } from "./theme";

const links = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"],
];

export function Navbar({
  page,
  session,
}: {
  page: string;
  session: {
    username?: string;
    guest: boolean;
    onLogout: (clear?: boolean) => void;
  };
}) {
  const [clear, onClear] = useState(false);
  useEffect(() => onClear(false), [session.username, session.guest]);
  const [open, setOpen] = useState<"mobile" | "profile" | "settings" | null>(
    null,
  );
  const [theme, toggleTheme, animate, setAnimate] = useTheme();
  const nav = useRef<HTMLElement>(null),
    linksRef = useRef<HTMLDivElement>(null),
    mobile = useRef<HTMLButtonElement>(null),
    profile = useRef<HTMLButtonElement>(null);
  const [train, setTrain] = useState<{ x: number; visible: boolean }>({
    x: 0,
    visible: false,
  });
  const { username, guest, onLogout } = session;
  const expanded = open === "profile" || open === "settings";
  const active = page === "studio" || page === "metro" ? "problems" : page;
  const close = () => setOpen(null);

  useEffect(close, [page, username]);
  useLayoutEffect(() => {
    const container = linksRef.current;
    if (!container) return;
    const sync = () => {
      const current = container.querySelector<HTMLElement>(
        'a[aria-current="page"]',
      );
      if (!current || container.offsetParent === null) {
        setTrain((prev) => (prev.visible ? { x: 0, visible: false } : prev));
        return;
      }
      const x = Math.round(current.offsetLeft + current.offsetWidth / 2);
      setTrain({ x, visible: true });
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(container);
    return () => observer.disconnect();
  }, [active]);
  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (!nav.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      close();
      (open === "mobile" ? mobile : profile).current?.focus();
    }
    const narrow = matchMedia("(max-width: 1020px)");
    narrow.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      narrow.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className="shell">
      <nav
        ref={nav}
        aria-label="Main"
        onClick={(e) => {
          if (e.target instanceof Element && e.target.closest("a")) close();
        }}
      >
        <a className="brand" href="#home">
          <img width="32" height="32" alt="" src="assets/byte.svg" /> CodeKar
        </a>
        <button
          ref={mobile}
          className="nav-icon mobile-toggle"
          aria-label="Navigation menu"
          aria-controls="destinations"
          aria-expanded={open === "mobile"}
          onClick={() => setOpen(open === "mobile" ? null : "mobile")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d={
                open === "mobile"
                  ? "M5 5l14 14M5 19 19 5"
                  : "M3 6h18M3 12h18M3 18h18"
              }
            />
          </svg>
        </button>
        <div
          id="destinations"
          ref={linksRef}
          className="links"
          data-open={open === "mobile"}
        >
          {links.map(([id, title]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "page" : undefined}
            >
              {title}
            </a>
          ))}
          <span
            className="nav-train"
            aria-hidden="true"
            data-visible={train.visible}
            style={{ transform: `translateX(${train.x}px)` }}
          >
            <svg viewBox="0 0 24 12" fill="none">
              <rect
                x="2"
                y="2"
                width="18"
                height="7"
                rx="1"
                fill="currentColor"
              />
              <rect x="4" y="4" width="3" height="2" fill="var(--bg)" />
              <rect x="9" y="4" width="3" height="2" fill="var(--bg)" />
              <rect x="14" y="4" width="4" height="2" fill="var(--peach)" />
              <rect x="19" y="5" width="3" height="3" fill="var(--signal)" />
              <rect x="5" y="9" width="3" height="2" fill="var(--mute)" />
              <rect x="14" y="9" width="3" height="2" fill="var(--mute)" />
            </svg>
          </span>
        </div>
        <div className="account">
          <Palette account={!!username && !guest} />
          <button
            type="button"
            className="nav-icon"
            id="theme"
            aria-label={
              "Switch to " + (theme === "dark" ? "light" : "dark") + " mode"
            }
            onClick={(e) => {
              close();
              toggleTheme(e.currentTarget);
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <g className="sun">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
              </g>
              <path
                className="moon"
                d="M20.8 14.1A9 9 0 0 1 9.9 3.2a9 9 0 1 0 10.9 10.9Z"
              />
            </svg>
          </button>
          <button
            ref={profile}
            className="profile-trigger"
            aria-label={"Profile menu, " + (username || "signed out")}
            aria-expanded={expanded}
            aria-controls="profile-panel"
            onClick={() => setOpen(expanded ? null : "profile")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 7 0 0 1 16 0" />
            </svg>
            <span>{guest ? "Guest" : username || "Account"}</span>
            <svg className="caret" viewBox="0 0 16 16" aria-hidden="true">
              <path d="m4 6 4 4 4-4" />
            </svg>
          </button>
          <div id="profile-panel" hidden={!expanded}>
            <a
              href="#profile"
              aria-current={page === "profile" ? "page" : undefined}
            >
              Profile
            </a>
            {!username && <a href="#guest">Continue as guest</a>}
            <button
              type="button"
              aria-controls="preferences"
              aria-expanded={open === "settings"}
              onClick={() =>
                setOpen(open === "settings" ? "profile" : "settings")
              }
            >
              Settings{" "}
              <span aria-hidden="true">{open === "settings" ? "−" : "+"}</span>
            </button>
            <div id="preferences" hidden={open !== "settings"}>
              <label>
                <input
                  type="checkbox"
                  checked={animate}
                  onChange={(e) => setAnimate(e.target.checked)}
                />{" "}
                Pixel dissolve
              </label>
              {username && (
                <label>
                  <input
                    type="checkbox"
                    checked={clear}
                    onChange={(e) => onClear(e.target.checked)}
                  />{" "}
                  Clear my drafts, bookmarks and revision queue on explicit
                  logout
                </label>
              )}
              <small>Reduced motion on your device takes priority.</small>
            </div>
            {(!username || guest) && <a href="#login">Log in</a>}
            {!username && <a href="#signup">Create account</a>}
            {username && (
              <button
                id="logout"
                onClick={() => {
                  close();
                  onLogout(clear);
                }}
              >
                {guest ? "Exit guest mode" : "Log out"}
              </button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
