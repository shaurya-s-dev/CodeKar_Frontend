const routes = [
  "home",
  "login",
  "signup",
  "guest",
  "problems",
  "metro",
  "history",
  "battles",
  "dashboard",
  "tournaments",
  "profile",
] as const;
export type Route = (typeof routes)[number] | `problem/${string}`;
export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, "");
  if (/^problem\/[a-z0-9-]+$/i.test(path)) return path as Route;
  return routes.find((route) => route === path) ?? "home";
}
