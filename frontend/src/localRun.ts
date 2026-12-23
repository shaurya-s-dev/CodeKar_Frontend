export type Point = { size: number; ms: number | null; status: string };
export type WorkerJob = { code: string; args: unknown[]; benchmark?: string };
export type Measurement = {
  output: string;
  ms: number;
  points?: Point[];
  estimate?: string;
};
export const supported = [
  "two-sum",
  "peak-profit",
  "max-streak",
  "binary-locate",
  "bracket-balance",
];
export function parseInputs(raw: string, count: number) {
  if (raw.length > 50000) throw Error("Use at most 50,000 characters.");
  let args: unknown;
  try {
    args = JSON.parse(raw);
  } catch {
    throw Error("Enter a JSON array of arguments.");
  }
  if (!Array.isArray(args) || args.length !== count)
    throw Error("Expected " + count + " arguments in a JSON array.");
  return args;
}
export function runLocal(
  job: WorkerJob,
  signal: AbortSignal,
): Promise<Measurement> {
  return new Promise((resolve, reject) => {
    const worker = new Worker("assets/localRun.js", { type: "module" });
    const abort = () => finish(() => reject(Error("Run cancelled.")));
    const timeout = window.setTimeout(
      () => finish(() => reject(Error("Local run timed out."))),
      job.benchmark ? 12000 : 5000,
    );
    function finish(action: () => void) {
      clearTimeout(timeout);
      signal.removeEventListener("abort", abort);
      worker.terminate();
      action();
    }
    worker.onerror = () =>
      finish(() => reject(Error("Could not load the local runner.")));
    worker.onmessage = ({ data }) =>
      finish(() => (data.error ? reject(Error(data.error)) : resolve(data)));
    if (signal.aborted) return abort();
    signal.addEventListener("abort", abort);
    worker.postMessage(job);
  });
}
