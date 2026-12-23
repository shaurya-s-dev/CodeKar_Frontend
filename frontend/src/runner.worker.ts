import variant from "@jitl/quickjs-asmjs-mjs-release-sync";
import { newQuickJSWASMModuleFromVariant } from "quickjs-emscripten-core";
import type { Measurement, Point, WorkerJob } from "./localRun";
const engine = newQuickJSWASMModuleFromVariant(variant);
function input(slug: string, n: number): unknown[] {
  const a = Array.from({ length: n }, (_, i) => i + 1);
  switch (slug) {
    case "two-sum":
      return [a, 2 * n - 1];
    case "peak-profit":
      return [a.reverse()];
    case "max-streak":
      return [a.map((i) => (i % 23) - 11)];
    case "binary-locate":
      return [a, -1];
    case "bracket-balance":
      return ["(".repeat(n / 2) + ")".repeat(n / 2)];
    default:
      throw Error("No benchmark for this problem.");
  }
}
async function execute({
  code,
  args,
  benchmark,
}: WorkerJob): Promise<Measurement> {
  const module = await engine;
  const deadline = performance.now() + 7500;
  function once(values: unknown[]) {
    const vm = module.newContext();
    try {
      vm.runtime.setMemoryLimit(16 * 1024 * 1024);
      vm.runtime.setMaxStackSize(512 * 1024);
      const stop = Math.min(deadline, performance.now() + 1000);
      vm.runtime.setInterruptHandler(() => performance.now() > stop);
      const src =
        "((encode)=>{\n" +
        code +
        "\n;return encode(solve(..." +
        JSON.stringify(values) +
        "));})(JSON.stringify)";
      const start = performance.now();
      const result = vm.evalCode(src);
      const ms = performance.now() - start;
      if (result.error) {
        result.error.dispose();
        throw Error(
          performance.now() >= stop
            ? "Time limit exceeded."
            : "Check your JavaScript and solve function.",
        );
      }
      try {
        if (vm.typeof(result.value) !== "string")
          throw Error("Return a JSON value from solve.");
        const output = vm.getString(result.value);
        if (output.length > 50000)
          throw Error("Output exceeds 50,000 characters.");
        return { output, ms };
      } finally {
        result.value.dispose();
      }
    } finally {
      vm.dispose();
    }
  }
  if (!benchmark) return once(args);
  const points: Point[] = [];
  for (const size of [1000, 2000, 4000, 8000, 16000]) {
    const values = input(benchmark, size);
    try {
      once(values);
      const times = [once(values).ms, once(values).ms, once(values).ms].sort(
        (a, b) => a - b,
      );
      points.push({ size, ms: times[1], status: "Measured" });
    } catch (e) {
      points.push({ size, ms: null, status: String(e) });
      break;
    }
  }
  const first = points[0]?.ms,
    last = points.at(-1)?.ms;
  const estimate =
    first && last && points.length === 5
      ? (last / first).toFixed(1) + "× time for 16× input"
      : "Incomplete measurement";
  return { output: "", ms: 0, points, estimate };
}
self.onmessage = async ({ data }: MessageEvent<WorkerJob>) => {
  try {
    self.postMessage(await execute(data));
  } catch (e) {
    self.postMessage({ error: String(e) });
  }
};
