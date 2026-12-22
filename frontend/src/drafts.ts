export const draftKey = (user: string, slug: string, lang: string) =>
  "codekar:draft:" + JSON.stringify([user, slug, lang]);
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
