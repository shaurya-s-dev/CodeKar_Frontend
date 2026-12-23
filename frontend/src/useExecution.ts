import { useRef, useEffect, useState } from "react";
import { parseInputs, runLocal, type Measurement } from "./localRun";
import type { useDraft } from "./useDraft";
export type Contract = {
  topic: string;
  args: string;
  input: unknown[];
  expected: unknown;
  example: string;
};
export type Verdict = {
  message: string;
  verdict?: string;
  passed?: number;
  total?: number;
};
export type Outcome = Verdict & {
  input?: string;
  output?: string;
  expected?: string;
  ms?: number;
};
export type Panel = "cases" | "results" | "custom" | "speed";
export type Submit = (
  code: string,
  lang: string,
  seconds: number,
) => Promise<Verdict>;
export function useExecution(
  slug: string,
  draft: ReturnType<typeof useDraft>,
  contract: Contract | undefined,
  submit: Submit,
  spent: React.RefObject<number>,
  show: () => void,
) {
  const [panel, select] = useState<Panel>("cases");
  const [custom, setCustom] = useState("");
  const [useCustom, choose] = useState(false);
  const [outcome, result] = useState<Outcome>();
  const [measurement, measure] = useState<Measurement>();
  const [action, busy] = useState("");
  const running = useRef<AbortController | null>(null);
  const [error, fail] = useState("");
  const { code, lang, notify, revision } = draft;
  const lastBench = useRef(0);
  function invalidate() {
    result(undefined);
    measure(undefined);
    fail("");
    if (running.current) running.current.abort();
  }
  function tab(value: Panel) {
    select(value);
    if (value === "custom" || value === "cases") choose(value === "custom");
  }
  useEffect(() => () => running.current?.abort(), []);
  async function execute(kind: "run" | "submit" | "speed") {
    if (running.current) return;
    const benchmark = kind === "speed";
    const version = revision.current;
    const controller = new AbortController();
    running.current = controller;
    const stale = () =>
      controller.signal.aborted || version !== revision.current;
    busy(kind);
    fail("");
    measure(undefined);
    if (!benchmark) {
      result(undefined);
      select("results");
      show();
    }
    try {
      if (!code.trim() || code.length > 50000)
        throw Error("Enter 1–50,000 characters.");
      if (kind === "submit") {
        notify("Submitting…");
        const record = await submit(code, lang, spent.current);
        spent.current = 0;
        if (stale()) {
          notify("Submitted the previous draft. Submit your edits separately.");
          return;
        }
        if (draft.reviewMode) draft.reviewed();
        result(record);
        notify(record.message);
        return;
      }
      if (lang !== "JS")
        throw Error(
          "Local runs support JavaScript only. Submit to grade other languages.",
        );
      if (!contract) throw Error("No sample is available for this problem.");
      if (benchmark) {
        if (outcome?.verdict !== "ACCEPTED")
          throw Error("Submit this version successfully first.");
        if (Date.now() - lastBench.current < 5000)
          throw Error("Wait five seconds between speed checks.");
        lastBench.current = Date.now();
      }
      const isCustom = useCustom && !benchmark;
      const args = isCustom
        ? parseInputs(custom, contract.input.length)
        : contract.input;
      const data = await runLocal(
        { code, args, benchmark: benchmark ? slug : undefined },
        controller.signal,
      );
      if (stale()) return;
      if (benchmark) {
        measure(data);
        return;
      }
      const message = isCustom
        ? "Custom run · ungraded"
        : "Sample run · ungraded";
      result({
        message,
        input: JSON.stringify(args),
        expected: isCustom ? undefined : JSON.stringify(contract.expected),
        output: data.output,
        ms: data.ms,
      });
      notify(message);
    } catch (e) {
      if (!stale()) {
        const msg = e instanceof Error ? e.message : String(e);
        fail(msg);
        notify(msg);
      }
    } finally {
      running.current = null;
      busy("");
    }
  }
  return {
    panel,
    tab,
    custom,
    useCustom,
    change: (value: string) => {
      invalidate();
      setCustom(value);
      notify("Custom input changed. Run to check it.");
    },
    invalidate,
    action,
    error,
    outcome,
    measurement,
    execute,
  };
}
