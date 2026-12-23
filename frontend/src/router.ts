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
export const topicPaths = {
  arrays: "Arrays",
  strings: "Strings",
  hashing: "Hashing",
  stacks: "Stacks",
  "binary-search": "Binary search",
  "linked-lists": "Linked lists",
  trees: "Trees",
  "dynamic-programming": "Dynamic programming",
} as const;
export function stationFor(path: string) {
  if (!path.startsWith("metro/")) return;
  const key = path.slice(6);
  return Object.hasOwn(topicPaths, key)
    ? topicPaths[key as keyof typeof topicPaths]
    : undefined;
}
export type Route =
  | `metro/${keyof typeof topicPaths}`
  | (typeof routes)[number]
  | `problem/${string}`;
export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, "");
  if (stationFor(path)) return path as Route;
  if (/^problem\/[a-z0-9-]+$/i.test(path)) return path as Route;
  return routes.find((route) => route === path) ?? "home";
}
