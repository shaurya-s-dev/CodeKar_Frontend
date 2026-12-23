import type { useExecution } from "./useExecution";
import { supported } from "./localRun";
export function SpeedCheck({
  job,
  slug,
  guest,
  lang,
}: {
  job: ReturnType<typeof useExecution>;
  slug: string;
  guest: boolean;
  lang: string;
}) {
  const benchData = job.measurement;
  const benchBusy = job.action === "speed";
  const eligible = job.outcome?.verdict === "ACCEPTED";
  return (
    <div className="case-box speed-box">
      {guest || document.documentElement.dataset.preview === "true" ? (
        <p>Speed check requires a signed-in local account.</p>
      ) : lang !== "JS" ? (
        <p>Speed check supports JavaScript only.</p>
      ) : !supported.includes(slug) ? (
        <p>No speed check is available for this problem.</p>
      ) : (
        <>
          <div className="speed-head">
            <button
              type="button"
              className="action"
              disabled={!!job.action || !eligible}
              onClick={() => job.execute("speed")}
            >
              {benchBusy ? "Measuring…" : "Run speed check"}
            </button>
            {!eligible && (
              <small>Submit this version and pass all tests first.</small>
            )}
            {benchData?.estimate && (
              <span className="runtime-pill">{benchData.estimate}</span>
            )}
          </div>
          <p>
            Median of three local JavaScript evaluations after warm-up. Includes
            parsing, excludes network time.
          </p>
          {job.error && <p role="alert">{job.error}</p>}
          {benchData?.points && benchData.points.length > 0 && (
            <div className="speed-grid">
              <SpeedChart points={benchData.points} />
              <table className="speed-table">
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Median (ms)</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {benchData.points.map((pt) => (
                    <tr key={pt.size}>
                      <td>{pt.size.toLocaleString()}</td>
                      <td>{pt.ms === null ? "—" : pt.ms}</td>
                      <td>{pt.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
function SpeedChart({
  points,
}: {
  points: { size: number; ms: number | null; status: string }[];
}) {
  const valid = points.filter((p) => p.ms !== null) as {
    size: number;
    ms: number;
    status: string;
  }[];
  if (!valid.length) return null;
  const maxMs = Math.max(1, ...valid.map((p) => p.ms));
  const maxSize = Math.max(1, ...points.map((p) => p.size));
  const W = 280,
    H = 120,
    P = 18;
  const xy = (size: number, ms: number) => [
    P + (size / maxSize) * (W - P * 2),
    H - P - (ms / maxMs) * (H - P * 2),
  ];
  const poly = valid.map((p) => xy(p.size, p.ms).join(",")).join(" ");
  return (
    <svg
      className="speed-chart"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Input size vs median runtime in milliseconds"
    >
      <line x1={P} y1={H - P} x2={W - P} y2={H - P} stroke="var(--border)" />
      <line x1={P} y1={P} x2={P} y2={H - P} stroke="var(--border)" />
      <polyline
        fill="none"
        stroke="var(--signal)"
        strokeWidth="2.5"
        points={poly}
      />
      {valid.map((p) => {
        const [x, y] = xy(p.size, p.ms);
        return (
          <circle key={p.size} cx={x} cy={y} r="3.5" fill="var(--peach)" />
        );
      })}
    </svg>
  );
}
