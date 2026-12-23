export const draftKey = (
  user: string,
  slug: string,
  lang: string,
  review = false,
) =>
  (review ? "codekar:review-draft:" : "codekar:draft:") +
  JSON.stringify([user, slug, lang]);
export const languages = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"],
};
export type Language = keyof typeof languages;
const memory = new Map<string, string>();
export function readDraft(key: string, fallback: string) {
  if (memory.has(key)) return memory.get(key)!;
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}
export function saveDraft(key: string, value: string) {
  memory.set(key, value);
  try {
    localStorage.setItem(key, value);
    memory.delete(key);
    return true;
  } catch {
    return false;
  }
}

export const personalKey = (owner: string, name: string) =>
  "codekar:personal:" + JSON.stringify([owner, name]);

export function belongsTo(key: string, owner: string) {
  return (
    key === "codekar:revision:" + owner ||
    ["draft", "review-draft", "personal"].some((type) =>
      key.startsWith("codekar:" + type + ":[" + JSON.stringify(owner) + ","),
    )
  );
}
export function clearPersonal(owner: string) {
  for (const key of memory.keys())
    if (belongsTo(key, owner)) memory.delete(key);
  for (const store of [localStorage, sessionStorage]) {
    for (const key of Object.keys(store))
      if (belongsTo(key, owner)) store.removeItem(key);
  }
}

export function hasDraft(key: string) {
  if (memory.has(key)) return true;
  try {
    return localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}
