import { useEffect, useRef, useState } from "react";

const demoSnippet = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`;

const stations: { name: string; x: number; y: number; line: "main" | "exp" }[] =
  [
    { name: "Arrays", x: 70, y: 70, line: "main" },
    { name: "Strings", x: 250, y: 70, line: "main" },
    { name: "Hashing", x: 430, y: 70, line: "main" },
    { name: "Stacks", x: 610, y: 70, line: "main" },
    { name: "Binary search", x: 770, y: 70, line: "main" },
    { name: "Linked lists", x: 250, y: 170, line: "exp" },
    { name: "Trees", x: 430, y: 170, line: "exp" },
    { name: "Dynamic programming", x: 650, y: 170, line: "exp" },
  ];

export function Guide({ paused }: { paused: boolean }) {
  const guide = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const [storySeen, setStorySeen] = useState(false);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("seen");
            if (e.target === storyRef.current) setStorySeen(true);
            observer.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    guide.current
      ?.querySelectorAll("section")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduced) {
      setTyped(demoSnippet.length);
      return;
    }
    if (!storySeen) return;
    let i = 0;
    const timer = window.setInterval(() => {
      i = Math.min(demoSnippet.length, i + 4);
      setTyped(i);
      if (i >= demoSnippet.length) clearInterval(timer);
    }, 32);
    return () => clearInterval(timer);
  }, [storySeen, paused]);

  const demoDone = typed >= demoSnippet.length;

  return (
    <section className="guide" ref={guide} data-paused={paused}>
      <div className="page">
        <ul className="languages" aria-label="Supported languages">
          {["JavaScript", "Python", "Java", "C++", "C"].map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>

        <section ref={storyRef} className="story-section">
          <div className="story-head">
            <span className="demo-badge">Demo · Sample battle</span>
            <h2>
              Practice DSA, race a friend, <span>trade hints.</span>
            </h2>
            <p>
              Same problem, same clock. Watch a sample round play out from first
              keystroke to finish.
            </p>
          </div>

          <div
            className="story-stage"
            data-active={storySeen}
            data-done={demoDone}
          >
            <div className="story-editor panel">
              <div className="kicker">1 · Code in 5 languages</div>
              <pre className="story-code" aria-label="Sample solution code">
                {demoSnippet.slice(0, typed)}
                {!demoDone && !paused && <span className="caret-block" />}
              </pre>
            </div>

            <div className="story-side">
              <div className="story-hint panel">
                <div className="kicker">2 · Hint in flight (Demo)</div>
                <div className="plane-lane" aria-hidden="true">
                  <span>You</span>
                  <div className="plane-wire">
                    <svg
                      className="paper-plane"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span>Akira</span>
                </div>
                <p className="bubble">
                  Akira · Try keeping seen numbers in a map.
                </p>
              </div>

              <div className="story-race panel">
                <div className="kicker">3 · Live race progress (Demo)</div>
                <div className="story-track">
                  <span>You</span>
                  <div className="train-track">
                    <span className="story-train lead">
                      <svg viewBox="0 0 24 12" fill="none" aria-hidden="true">
                        <rect
                          x="2"
                          y="2"
                          width="18"
                          height="7"
                          rx="1"
                          fill="currentColor"
                        />
                        <rect
                          x="19"
                          y="5"
                          width="3"
                          height="3"
                          fill="var(--signal)"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="story-track">
                  <span>Akira</span>
                  <div className="train-track">
                    <span className="story-train">
                      <svg viewBox="0 0 24 12" fill="none" aria-hidden="true">
                        <rect
                          x="2"
                          y="2"
                          width="18"
                          height="7"
                          rx="1"
                          fill="currentColor"
                        />
                        <rect
                          x="19"
                          y="5"
                          width="3"
                          height="3"
                          fill="var(--peach)"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="story-cta">
            <a className="action primary" href="#battles">
              Explore battles →
            </a>
            <a className="action secondary" href="#tournaments">
              Explore tournaments
            </a>
          </div>
        </section>

        <section className="metro-section">
          <div className="kicker">CodeKar Metro</div>
          <h2>Topics on the practice line</h2>
          <p>
            Choose a topic below to open its station. Each stop includes a
            technique to try, practice problems and your progress.
          </p>
          <div className="metro-wrap">
            <svg
              className="metro-map"
              viewBox="0 0 860 220"
              role="img"
              aria-label="Metro map of 8 DSA problem topics"
            >
              <path
                className="metro-line main"
                d="M70 70 H770"
                fill="none"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                className="metro-line exp"
                d="M250 70 V170 H650"
                fill="none"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {stations.map((s) => (
                <g key={s.name} className="metro-station">
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r="10"
                    className={"station-dot " + s.line}
                  />
                  <text
                    x={s.x}
                    y={s.y + (s.y < 120 ? -22 : 28)}
                    textAnchor="middle"
                  >
                    {s.name}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <ul className="metro-chips" aria-label="Problem topics">
            {stations.map((s) => (
              <li key={s.name}>
                <a href={"#metro/" + s.name.toLowerCase().replaceAll(" ", "-")}>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="playbook">
          <div className="kicker">Practice plan</div>
          <h2>Got 20 minutes?</h2>
          <p>
            One problem, three passes. Start with Two Sum and see how much you
            can explain before you touch the keyboard.
          </p>
          <ol>
            <li>
              <small>03 min</small>
              <h3>Trace a pair</h3>
              <p>
                For [2, 7, 11, 15] and a target of 9, which two indices would
                you return? Why indices instead of values?
              </p>
              <a href="#problem/two-sum">Open Two Sum →</a>
            </li>
            <li>
              <small>12 min</small>
              <h3>Build and test</h3>
              <p>
                Start with a loop. Try [3, 3] with a target of 6. Can you avoid
                using the same index twice?
              </p>
              <a href="#metro/hashing">Study hashing →</a>
            </li>
            <li>
              <small>05 min</small>
              <h3>Explain the trade</h3>
              <p>
                Compare checking every pair with storing earlier values in a
                map. Where did the extra memory save time?
              </p>
              <a href="#history">Review attempts →</a>
            </li>
          </ol>
        </section>
        <section>
          <h2>FAQ</h2>
          {[
            [
              "Is an account needed?",
              "Explore with sample data in Guest Mode. To play together, both players need accounts on the same server.",
            ],
            [
              "Which languages can I use?",
              "Write in C, C++, Java, Python or JavaScript. Run checks a JavaScript example or custom input in this browser. Full grading needs a connected judge.",
            ],
            [
              "Is code really judged?",
              "Local accounts can run supported problems against test cases. Guest battles are simulated and guest attempts are ungraded.",
            ],
            [
              "What gets saved on this device?",
              "Drafts stay in this browser by problem and language. Guest attempts disappear on refresh. Download code you want to keep, especially on a shared computer.",
            ],
            [
              "How do I review a problem?",
              "After an accepted solution, the review queue schedules another try in three days. Passing due reviews moves the interval to seven days, then thirty. Guest mode shows a sample queue.",
            ],
            [
              "What can I share?",
              "Open Progress and choose a month in Wrapped. Download a portrait PNG with your stats. Guest images are labelled as samples.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        <section>
          <h2>One problem closer.</h2>
          <a className="action primary" href="#problems">
            Start practicing →
          </a>
        </section>

        <footer>
          <a className="brand" href="#home">
            <img width="32" height="32" alt="" src="assets/byte.svg" /> CodeKar
          </a>
          <a href="#problems">Practice</a>
          <a href="#metro">Metro</a>
          <a href="#dashboard">Progress</a>
          <a href="#history">Submissions</a>
          <a
            href="#home"
            onClick={() => {
              document.querySelector<HTMLElement>(".shell .brand")?.focus();
              window.scrollTo(0, 0);
            }}
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
