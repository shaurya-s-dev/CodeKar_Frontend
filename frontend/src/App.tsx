import { clearPersonal } from "./drafts";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
} from "react";
import { createRoot } from "react-dom/client";
import { Guide } from "./Guide";
import { Hero, Account } from "./Entry";
import { Metro } from "./Metro";
import { Navbar } from "./Navbar";
import { Fireworks } from "./Fireworks";
import { TrainDoors } from "./TrainDoors";
import { PageHeader } from "./PageHeader";
import { Practice, type Problem } from "./Practice";
import { Studio } from "./Studio";
import { Room } from "./Room";
import { Lobby } from "./Lobby";
import { History } from "./History";
import { recordRoom } from "./dojo";
import { Dashboard } from "./Dashboard";
import { Profile } from "./Profile";
import {
  remember,
  type Stats,
  type Recent,
  type RoomData,
  type RoomRequest,
} from "./types";
import { stationFor, parseHash, type Route } from "./router";
import {
  readRevisionQueue,
  writeRevisionQueue,
  recordReviewResult,
} from "./revision";
import * as server from "../js/api.js";
import * as guest from "../js/guest.js";
import { contracts } from "../js/contracts.js";

function subscribe(refresh: () => void) {
  window.addEventListener("hashchange", refresh);
  return () => window.removeEventListener("hashchange", refresh);
}
const getRoute = () => parseHash(location.hash);
const titles: Record<string, string> = {
  home: "Practice & compete",
  login: "Log in",
  signup: "Create account",
  dashboard: "Progress",
  profile: "Profile",
  battles: "Battles",
  tournaments: "Tournaments",
  metro: "CodeKar Metro",
  problems: "Practice",
  history: "My submissions",
  studio: "Editor",
};
function App() {
  const route = useSyncExternalStore(subscribe, getRoute);
  const page = route.startsWith("problem/")
    ? "studio"
    : stationFor(route)
      ? "metro"
      : route;
  const [paused, pause] = useState(false);
  const [celebrate, setCelebrate] = useState(0);
  const motion = { paused, toggle: () => pause((v) => !v) };
  const [mode, change] = useState<"guest" | "account" | "visitor">("visitor");
  const [notice, tell] = useState("");
  const [warning, warn] = useState(false);
  const target = useRef<Route>("problems");
  const main = useRef<HTMLElement>(null);
  const auth = page === "signup" || page === "login";
  const privatePage = !auth && page !== "home";
  useEffect(() => {
    if (mode === "visitor" && privatePage && route === getRoute()) {
      guest.startGuest();
      change("guest");
    }
    if (page === "guest" || (auth && mode === "account"))
      location.replace("#problems");
    document.title = (titles[page] ?? "Practice") + " | CodeKar";
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [route, page, privatePage, auth, mode]);
  useEffect(() => {
    const expire = () => {
      target.current = ["login", "signup", "guest", "home"].includes(getRoute())
        ? "problems"
        : getRoute();
      warn(false);
      tell("Your session expired. Log in again to continue.");
      change("visitor");
      location.replace("#login");
    };
    const warning = () => warn(true);
    window.addEventListener("signed-out", expire);
    window.addEventListener("session-warning", warning);
    window.addEventListener("pageshow", server.checkExpiry);
    document.addEventListener("visibilitychange", server.checkExpiry);
    return () => {
      window.removeEventListener("signed-out", expire);
      window.removeEventListener("session-warning", warning);
      window.removeEventListener("pageshow", server.checkExpiry);
      document.removeEventListener("visibilitychange", server.checkExpiry);
    };
  }, []);
  const sample = mode === "guest";
  function logout(clear = false) {
    if (clear) {
      if (
        !confirm(
          "Delete your drafts, bookmarks, review schedule and local battle records in this browser and sign out?",
        )
      )
        return;
      try {
        clearPersonal(sample ? "guest" : "account:" + server.username);
      } catch {
        alert(
          "Browser storage could not be cleared. Check the site data on this device.",
        );
      }
    }

    if (
      !clear &&
      sample &&
      !confirm("Exit and clear sample history? Drafts stay in this browser.")
    )
      return;
    if (sample) guest.clearSession();
    else {
      server.logout().catch(() => {});
      server.clearSession();
    }
    change("visitor");
    tell("");
    warn(false);
    target.current = "problems";
    location.replace(sample ? "#home" : "#login");
  }
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>
      <Navbar
        page={page}
        session={{
          username: sample ? guest.username : server.username,
          guest: sample,
          onLogout: logout,
        }}
      />
      <main
        data-inner={privatePage}
        data-paused={paused}
        ref={main}
        id="main"
        tabIndex={-1}
      >
        {warning && (
          <p id="expiry" role="status">
            Session ending soon. Drafts stay on this device.
          </p>
        )}
        {page === "home" && (
          <>
            <Hero motion={motion} />
            <Guide paused={paused} />
          </>
        )}
        {auth && (
          <Account
            key={page}
            motion={motion}
            signup={page === "signup"}
            notice={notice}
            done={(registered) => {
              if (registered) {
                tell("Account created. Log in with your new password.");
                location.hash = "login";
                return;
              }
              guest.clearSession();
              change("account");
              tell("");
              location.hash = target.current;
              target.current = "problems";
            }}
          />
        )}
        {mode !== "visitor" && (
          <Workspace
            key={mode}
            sample={sample}
            route={route}
            page={page}
            onCelebrate={() => setCelebrate((n) => n + 1)}
          />
        )}
      </main>
      <Fireworks trigger={celebrate} paused={paused} />
      {!paused && (
        <TrainDoors route={route} label={titles[page] ?? "Practice"} />
      )}
    </>
  );
}
type Item = ComponentProps<typeof Studio>["item"];
function Workspace({
  sample,
  route,
  page,
  onCelebrate,
}: {
  sample: boolean;
  route: Route;
  page: string;
  onCelebrate: () => void;
}) {
  const api = sample ? guest : server;
  const [room, setRoom] = useState<RoomData | null>(null);
  const [recent, setRecent] = useState<Recent[]>([]);
  const [connection, status] = useState("");
  const [error, fail] = useState("");
  const [version, retry] = useState(0);
  const [data, load] = useState<{
    route: Route;
    catalog: Problem[];
    stats?: Stats;
    item?: Item;
  }>();
  const grading = useRef(true);
  const saved = useRef(new Set<string>());
  const alive = useRef(true);
  const prevRoom = useRef<RoomData | null>(null);
  useEffect(
    () => () => {
      alive.current = false;
    },
    [],
  );
  const request: RoomRequest = async (payload) => {
    const response = await api.arena(payload, "");
    if (!alive.current) throw Error("Session ended.");
    return response;
  };
  function update(next: RoomData | null) {
    const latestMatch = next?.rounds.at(-1)?.find((m) => m.seat >= 0);
    const prevMatch = prevRoom.current?.rounds.at(-1)?.find((m) => m.seat >= 0);
    if (
      next &&
      latestMatch?.finished &&
      latestMatch.winner === api.username &&
      (prevRoom.current?.code !== next.code || !prevMatch?.finished)
    ) {
      onCelebrate();
    }
    if (!sample && next) recordRoom(api.username, prevRoom.current, next);
    prevRoom.current = next;
    setRoom(next);
    status("");
    if (next) setRecent((list) => remember(list, next));
  }
  useEffect(() => {
    if (!room) return;
    let active = true;
    let timer: number;
    async function poll() {
      try {
        const next = await request({ action: "state", room: room!.code });
        if (active) update(next);
      } catch (e) {
        if (active) {
          status(String(e));
          timer = window.setTimeout(poll, 3000);
        }
      }
    }
    timer = window.setTimeout(poll, room.finished ? 2500 : 1000);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [room]);
  useEffect(() => {
    let active = true;
    fail("");
    load(undefined);
    async function fetchPage() {
      if (page === "studio") {
        const [item, catalog] = await Promise.all([
          api.problem(route.slice(8)),
          api.listProblems().catch(() => []),
        ]);
        if (active) load({ route, item, catalog });
      } else if (
        [
          "dashboard",
          "battles",
          "tournaments",
          "profile",
          "metro",
          "problems",
        ].includes(page)
      ) {
        const [catalog, stats] = await Promise.all([
          api.listProblems(),
          Promise.resolve()
            .then(() => api.arena({ action: "stats" }, ""))
            .catch((e) => {
              if (page !== "problems" && page !== "metro") throw e;
            }),
        ]);
        if (active) {
          grading.current = !!stats;
          load({ route, catalog, stats });
        }
      }
    }
    fetchPage().catch((e) => {
      if (active) fail(String(e));
    });
    return () => {
      active = false;
    };
  }, [page, route, version, api]);
  const match = room?.rounds.at(-1)?.find((m) => m.seat >= 0);
  async function submit(code: string, language: string, seconds: number) {
    const slug = route.slice(8);
    const owner = api.username;
    const playing = room && match && !match.finished && match.slug === slug;
    if (Object.hasOwn(contracts, slug) && (grading.current || playing)) {
      const result = await api.arena(
        {
          action: "attempt",
          slug,
          code,
          language,
          seconds,
          ...(playing
            ? { room: room.code, round: room.rounds.length - 1 }
            : {}),
        },
        "",
      );
      if (!alive.current) throw Error("Session ended.");
      if (sample) await guest.submit(slug, language, code, "UNGRADED");
      if (playing) {
        try {
          const next = await request({ action: "state", room: room.code });
          if (!sample) recordRoom(owner, room, next);
          setRoom((prev) =>
            prev?.code === next.code && prev.now <= next.now ? next : prev,
          );
          setRecent((list) => remember(list, next));
        } catch {
          status("Waiting for a room update…");
        }
      }
      if (!alive.current || owner !== api.username)
        throw Error("Session ended.");
      if (sample) {
        return {
          message: playing
            ? "Sample round complete · View the room for results."
            : "Saved in guest history · Code was not graded.",
        };
      }
      if (result.verdict === "ACCEPTED") onCelebrate();
      const userKey = "account:" + api.username;
      const updatedQueue = recordReviewResult(
        readRevisionQueue(userKey),
        slug,
        result.verdict === "ACCEPTED",
      );
      writeRevisionQueue(userKey, updatedQueue);
      return {
        verdict: String(result.verdict),
        passed: Number(result.passed),
        total: Number(result.total),
        message:
          result.verdict.replaceAll("_", " ") +
          " · " +
          result.passed +
          "/" +
          result.total +
          " tests passed.",
      };
    }
    await api.submit(slug, language, code);
    saved.current.add(slug);
    return { message: "Saved without grading." };
  }
  if (page === "history")
    return (
      <section id="history" className="page">
        <img className="glyph" alt="" src="assets/disk.svg" width={40} />
        <PageHeader label="Code archive" title="My submissions" />
        <p>
          {sample
            ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit."
            : "Select a problem to view code. Pending solutions haven’t been graded."}
        </p>
        <History api={api} />
      </section>
    );
  if (["home", "login", "signup", "guest"].includes(page)) return null;
  if (error)
    return (
      <p className="page" role="alert">
        {error}{" "}
        <button className="action" onClick={() => retry(version + 1)}>
          Retry
        </button>
      </p>
    );
  if (!data || data.route !== route)
    return (
      <p className="page" role="status">
        Loading…
      </p>
    );
  const { catalog, stats, item } = data;
  const roomProps = { request, update };
  if (item)
    return (
      <section id="studio" className="page">
        <Studio
          key={route}
          item={item}
          catalog={catalog}
          api={api}
          guest={sample}
          user={api.username}
          submit={submit}
        >
          {room && match?.slug === item.slug && (
            <Room room={room} compact {...roomProps} />
          )}
        </Studio>
      </section>
    );
  if (page === "metro" || page === "problems") {
    const Library = page === "metro" ? Metro : Practice;
    return (
      <section className="page" id={page === "metro" ? "metro" : "library"}>
        <div className="flex flex-wrap justify-between items-center gap-2">
          {page === "metro" ? (
            <PageHeader label="Study routes" title="CodeKar Metro" />
          ) : (
            <>
              <PageHeader label="Problem library" title="Practice" />
              <a href="#metro" className="action secondary">
                CodeKar Metro →
              </a>
            </>
          )}
        </div>
        <Library
          station={stationFor(route)}
          guest={sample}
          ready={!!stats}
          user={api.username}
          rows={catalog.map((p) => {
            const attempts = stats?.attempts.filter((a) => a.slug === p.slug);
            return {
              ...p,
              topic:
                (contracts as Record<string, { topic: string }>)[p.slug]
                  ?.topic || "Other",
              status: !attempts
                ? "Unrated"
                : attempts.some((a) => a.verdict === "ACCEPTED")
                  ? "Solved"
                  : attempts.length || saved.current.has(p.slug)
                    ? "Attempted"
                    : "Unsolved",
            };
          })}
        />
      </section>
    );
  }
  if (!stats) return null;
  const tournament = page === "tournaments";
  return (
    <section id="extra" className="page">
      <div id="connection" role="status">
        {connection}
      </div>
      {page === "dashboard" ? (
        <Dashboard stats={stats} catalog={catalog} />
      ) : page === "profile" ? (
        <Profile stats={stats} catalog={catalog} />
      ) : room && room.size > 2 === tournament ? (
        <Room room={room} {...roomProps} />
      ) : (
        <Lobby
          key={page}
          {...{ request, recent, tournament, stats, catalog }}
          join={(next) => {
            update(next);
            location.hash = next.size > 2 ? "tournaments" : "battles";
          }}
        />
      )}
    </section>
  );
}
if (
  location.port === "5500" &&
  ["localhost", "127.0.0.1"].includes(location.hostname)
)
  location.replace("http://127.0.0.1:8094/" + location.hash);
else createRoot(document.querySelector("#app")!).render(<App />);
