import { useRef, useState } from "react";
const questions: Record<string, string> = {
  Arrays: "What should stay true after processing each element?",
  Strings: "What happens with repeated characters or a one-character string?",
  Hashing: "What would you store to avoid searching twice?",
  Stacks: "Which item should come off the stack first?",
  "Linked lists": "Which pointer must you save before changing a link?",
  Trees: "What should an empty subtree return?",
  "Binary search": "Which half can you safely discard, and why?",
  "Dynamic programming":
    "What is the smallest state that describes the remaining work?",
};
export function Duck({ topic, title }: { topic: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const prompts = [
    "Explain " +
      title +
      " in one sentence. What goes in and what should come out?",
    "Walk through the simplest solution by hand. Where does it repeat work?",
    questions[topic] ?? "Which assumption could fail on an edge case?",
    "Invent an input that might break your approach. What answer do you expect?",
    "How do runtime and memory grow when the input doubles?",
  ];
  const [step, move] = useState(0);
  const [notes, set] = useState<Record<number, string>>({});
  return (
    <>
      <button className="action" onClick={() => dialog.current?.showModal()}>
        🦆 Rubber Duck
      </button>
      <dialog className="ck-dialog" aria-label="Rubber Duck" ref={dialog}>
        <div className="flex justify-between items-center">
          <b>
            🦆 Rubber Duck · {step + 1}/{prompts.length}
          </b>
          <button className="action" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
        <p aria-live="polite">{prompts[step]}</p>
        <textarea
          rows={4}
          aria-label="Your explanation"
          placeholder="Think out loud…"
          value={notes[step] ?? ""}
          onChange={(e) => set({ ...notes, [step]: e.target.value })}
        />
        <p>Self-guided · Notes disappear when you leave this problem.</p>
        <div className="flex justify-between">
          <button
            className="action"
            disabled={!step}
            onClick={() => move(step - 1)}
          >
            Back
          </button>
          <button
            className="action primary"
            onClick={() =>
              step === prompts.length - 1
                ? dialog.current?.close()
                : move(step + 1)
            }
          >
            {step === prompts.length - 1 ? "Back to code" : "Next question"}
          </button>
        </div>
      </dialog>
    </>
  );
}
