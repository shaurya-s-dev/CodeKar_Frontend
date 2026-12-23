import type { Outcome } from "./useExecution";
export function Results({
  outcome,
  message,
  guest,
}: {
  outcome?: Outcome;
  message: string;
  guest: boolean;
}) {
  return (
    <div className="case-box">
      {outcome?.verdict && (
        <span
          className={
            "verdict-pill " + (outcome.verdict === "ACCEPTED" ? "pass" : "fail")
          }
        >
          {outcome.verdict.replaceAll("_", " ")}
        </span>
      )}
      <p role="status" id="result">
        {message}
      </p>
      {outcome?.ms !== undefined && (
        <span className="runtime-pill">
          Local JS evaluation · {outcome.ms.toFixed(2)} ms
        </span>
      )}
      {outcome?.output !== undefined && (
        <div className="case-grid">
          {[
            ["Input", outcome.input],
            ["Your output", outcome.output],
            ["Expected", outcome.expected],
          ].map(
            ([name, value]) =>
              value !== undefined && (
                <div key={name}>
                  <span className="kicker">{name}</span>
                  <pre>{value}</pre>
                </div>
              ),
          )}
        </div>
      )}
      {guest && (
        <div className="signal-track guest" aria-label="Ungraded preview">
          <div className="signal-lamps">
            {[0, 1, 2, 3].map((i) => (
              <span className="signal-lamp grey" key={i} />
            ))}
          </div>
          <span>Guest attempts are ungraded.</span>
        </div>
      )}
      {outcome?.total !== undefined &&
        outcome.passed !== undefined &&
        outcome.total > 0 && (
          <div className="signal-track">
            <span className="signal-train" aria-hidden="true">
              <svg viewBox="0 0 24 12" fill="currentColor">
                <rect x="1" y="2" rx="2" width="20" height="7" />
                <path d="M20 5h4v4h-4z" />
                <circle cx="6" cy="10" r="2" />
                <circle cx="17" cy="10" r="2" />
              </svg>
            </span>
            <progress
              aria-label="Tests passed"
              max={outcome.total}
              value={outcome.passed}
            />
            <span>
              {outcome.passed} passed · {outcome.total - outcome.passed}{" "}
              remaining. Individual results unavailable.
            </span>
          </div>
        )}
    </div>
  );
}
