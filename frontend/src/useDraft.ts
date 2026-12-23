import { useState, useRef } from "react";
import { starter } from "../js/starter.js";
import { contracts } from "../js/contracts.js";
import {
  draftKey,
  hasDraft,
  readDraft,
  saveDraft,
  personalKey,
  type Language,
} from "./drafts";
export function useDraft(owner: string, slug: string) {
  const marker = personalKey(owner, "review");
  const [reviewMode, review] = useState(() => {
    try {
      return sessionStorage.getItem(marker) === slug;
    } catch {
      return false;
    }
  });
  const [reviewCopy, copy] = useState(reviewMode);
  const [lang, select] = useState<Language>("JS");
  const initial = (l: Language = lang) =>
    Object.hasOwn(contracts, slug) ? starter(slug, l) : "";
  const load = (l: Language, revision: boolean) =>
    readDraft(draftKey(owner, slug, l, revision), initial(l));
  const [code, set] = useState<string>(() => load(lang, reviewCopy));
  const [message, notify] = useState("Drafts stay in this browser.");
  const current = useRef(code);
  const revision = useRef(0);
  function replace(next: string) {
    revision.current++;
    current.current = next;
    set(next);
  }
  function edit(s: string) {
    replace(s);
    const saved = saveDraft(draftKey(owner, slug, lang, reviewCopy), s);
    notify(
      saved
        ? reviewCopy
          ? "Review draft saved separately."
          : "Draft saved locally."
        : "Storage unavailable. Download to keep your draft.",
    );
  }
  function language(l: Language) {
    select(l);
    replace(load(l, reviewCopy));
    notify("Drafts stay in this browser.");
  }
  function reviewed() {
    review(false);
    try {
      sessionStorage.removeItem(marker);
    } catch {
      /* Storage unavailable. */
    }
  }
  function switchDraft() {
    const next = !reviewCopy;
    copy(next);
    replace(load(lang, next));
    notify(next ? "Review draft" : "Original draft");
  }
  return {
    lang,
    code,
    current,
    revision,
    edit,
    language,
    initial,
    message,
    notify,
    reviewMode,
    reviewed,
    reviewCopy,
    canSwitch:
      !reviewMode &&
      (reviewCopy || hasDraft(draftKey(owner, slug, lang, true))),
    switchDraft,
  };
}
