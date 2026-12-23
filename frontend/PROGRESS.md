# CodeKar frontend migration

## Checkpoint
- cc2a272 — 0.1. React navbar, Settings, guest menu, shared headings and theme transition complete. Keep these. See later checkpoints for migration status.
- 0.2 — Playwright baseline. Run npm run baseline with Spring on 8094. Screenshots are ignored locally. Check home, login, signup, practice, dashboard, profile, history, battles, room, tournaments and editor. Desktop and mobile in both themes, reduced motion, fixed clock. Check CSP, no console errors, no guest API calls, lazy Monaco.

## Output path inventory before Vite
- Spring pom.xml copies frontend/index.html, css/**, js/** and assets/** to classpath static. Local 8094 uses the frontend file directory first. SecurityConfig allows those paths and restricts scripts, connections and workers to self.
- Deployment build-site.mjs copies those same paths into dist and marks html data-preview when CODEKAR_API_ORIGIN is absent. vercel.mjs runs node build-site.mjs, serves dist and conditionally rewrites /api. No changes there.
- index.html loads css/site.css and module entry. build.mjs generates js/contracts.js, Monaco JS/CSS, worker and notices. Vite generates the app bundle. Monaco resolves editorWorker.js relative to assets/monaco.js.
- Spring ArenaController starts ../frontend/arena/worker.mjs and grade.mjs from backend. Node uses cases, sandbox and native runtime files outside served paths. Preserve these and tests importing js/api.js and js/guest.js.
- Keep stable public paths. Git history supplies each entry's own hash via git log --oneline -- PROGRESS.md. Record the previous hash in each next checkpoint.

Open issues: hosted auth and Google unavailable, guest scores simulated. See latest entry below.
After 9689e7f - 0.3 Set up strict TypeScript and Vite with stable build paths. Fixed missing React runtime in Vite JSX. Checks passed. Next: 0.4 Spring verification.
After 087c92a - 0.4 Verify production output under Spring CSP. 44 captures including lazy editor and guest mode. Run node baseline.mjs checks to repeat. Checks passed. Next: 1 typed shell.
After ab4b6cd - 1 Type the existing navigation and validate hash routes. Converted Navbar, PageHeader and theme in place. Reject invalid studio links. Checks passed. Next: 2A Practice.
After 95ef0d1 - 2A Add responsive React practice table and filters. Replaced renderCatalog and its row styles. Sample room code uses crypto.randomUUID, explaining four capture differences. Checks passed. Next: 2B editor.
After 13ad182 - 2B Move editor into React with isolated drafts and submission tabs. Replaced imperative editor and disposed Monaco model, observers and timers on unmount. Checks passed. Next: 3A canvas.
After 13ad182 - 2B Move editor into React with isolated drafts and submission tabs. Replaced imperative editor and disposed Monaco model, observers and timers on unmount. Checks passed. Next: 3A canvas.
After 630c22b - 3A Manage the Tokyo canvas and animation lifecycle with React. Retired js/motion.js after removing the only import. Dispose timers and observers on route changes. Checks passed. Next: 3B landing sections.
After 630c22b - 3A Manage the Tokyo canvas and animation lifecycle with React. Retired js/motion.js after removing the only import. Dispose timers and observers on route changes. Checks passed. Next: 3B landing sections.
After aac7fed - 3B Add landing walkthrough and real guest screenshots in both themes. Removed superseded Guide markup and glyph effects. Regenerate images with node showcase.mjs. Checks passed. Next: 4A recent matches.
After d4de995 - 4A Type the room lobby and retain recent matches per session. Lobby moved out of views.jsx. Recent rooms store summaries only. Checks passed. Next: 4B match room.
After 8895443 - 4B Add player cards and post-match discussion to the match chat. Room moved into typed component. Post-match uses the same per-round chat so hint context remains. Checks passed. Next: 4C history.
After a9d0726 - 4C Share filtered submission history and source view with editor. Removed imperative history loader and unused DOM helpers. Spring history needs individual detail requests to identify problems. Checks passed. Next: 5 analytics.
After 290307c - 5 Type the existing progress dashboard and activity metrics. Extracted Dashboard. Topic grouping no longer depends on Object.groupBy. Checks passed. Next: 6 tournaments.
After 9d46a80 - 6 Clarify tournament rounds and test both bracket sizes. Fixed final winner label and incorrect rotating problem text on guest events. Checks passed. Next: 7 profile.
After 9661e9e - 7 Type profile and add public card preview. Removed Profile from views.jsx. Card is local and guest badges are labelled. Checks passed. Next: 8 auth and routing.
After ea32da3 - 8 Move auth and session routing to React and remove legacy controller. Removed js/script.js, App.jsx, arena.jsx and views.jsx after switching index and Vite and verifying no remaining source imports. Stale login responses cannot replace an active session. Checks passed. Next: 9 final verification.
After 6939bba - 9 Finish mobile, keyboard, session and draft regression checks. Removed stale problem counter and history summary styles after the table migration. Fixed wrapping, radio keyboard groups, duplicate chat sends and guest exit. Checks passed. Next: final capture audit.

## Final audit
- 3c00896 completed Phase 9. The final screenshot pass exposed the desktop drawer trigger overriding responsive styles. Added desktop and phone assertions and fixed the trigger. Capture fixtures now use reproducible room codes without changing app randomness.
- Local only. Open issues: Google OAuth and published profiles require backend support. Guest matches, standings and messages are simulated. Guest solutions are ungraded. Recent rooms are session-only. The Spring history list omits problem identifiers, so details load in batches. No live account or two-user verification in this pass.
- Local setup in ARENA.md. Run node baseline.mjs checks to compare the final Spring build with the ignored baseline folder.
After 3c00896 - 9 Verify responsive controls and refresh walkthrough captures. Playwright under Spring CSP, 44 captures, native judge (5), Node (13), Vitest (5), type, lint, format and production build passed. Checks passed. Next: no pending frontend phase.
After 091ff06 - Audit 1 Fix stale match state and duplicate hints with live browser coverage. Disposable Spring on 18094. Separate accounts, same-browser draft isolation, navigation, delayed/offline requests, 4 and 8 player finals and real five-minute battle. Checks passed. Next: UI polish.
After f09e9ef - Audit 2 Refine responsive layouts contrast and guest copy. Checked all main routes and rooms at 1920, 1366, 768 and 390 in both themes. Checks passed. Next: hero interactions.
After 110ab07 - Audit 3 Synchronize departures with train, add layered rain and robot gaze. Kept baked-in night rain to preserve pixel art. Replace midnight only with dry matching artwork. Pause now retains canvas time. Checks passed. Next: asset and CI quality.
After e8f87d9 - Audit 4 Convert raster assets to WebP, load active theme images only, remove unused asset dirs/CSS, add CI, RELEASE.md and INTEGRATION.md updates. Checks passed. Next: Part 2.
After 2b87feb - Part 2 Use midnight-clean.webp, replace rain with pixel snow/sakura and celebration fireworks, build LeetCode-style split view with mobile tabs, expand to 25 verified problems, and add train-line navbar. Checks passed.
After 7d862ff - Part 2B Restore two-layer dark-mode rain, full-height split view with custom input and 3 mobile tabs, and align 25 problems across all 8 requested topics with examples and constraints. Checks passed.

## Editor reliability pass after 138d84e
- Split Studio into editor, local execution, draft, result and speed-check modules. Sample and custom runs use a dedicated limited QuickJS worker. Only Submit sends attempts. The UI shows aggregate grades, and labels local evaluation time separately.
- Scoped practice state to each identity, retained original and review drafts separately, and added opt-in cleanup on explicit logout. Old unowned bookmark and recent keys are ignored and left intact. Fixed guest hints by slug and guarded pending hint requests and ticket replies in the UI.
- Passed typecheck, lint, Prettier, production build, 17 Node tests, 14 Vitest tests, 5 native tests, smoke and studio-check, 44 Spring browser captures, layouts at four widths in both themes, account isolation and outages, a timed 1v1 with discussion, and 4/8-player tournaments.
- Reproduce with npm run test:e2e and npm run test:layouts on 8094. Use npm run test:studio and npm run test:live only against an isolated temporary local Spring profile on port 18094. Live tests create disposable accounts.
- Backend work remains for ungraded runs in other languages, per-case judge results, authoritative ticket charging and server-side limits. Client timing is an estimate. No backend, server-side arena or deployment changes.
Progress now exports monthly PNGs and shows ranks. Local battle and hint observations only. Sensei requires 500 distinct solves and five opponents helped. Verified typecheck, lint, build, 34 tests, eight layouts and two PNG downloads. Next: server-backed history when available.
Added Metro, command palette, Zen, Duck, city effects and refreshed editor. Passed typecheck, lint, build, 34 automated tests, smoke, layouts and node journey.mjs. Guest progress is sample data. No deployment.
Local UI and review pass. Added topic links, study instructions, inner-page pattern, animations and clearer grading rules. Fixed Practice row overlap and resume state, local data checks and session handling. Typecheck, lint, formatting, build, 20 unit + 17 Node + 5 native tests (native passed separately after timeout), layouts, smoke, journey, studio, account and 4/8 brackets passed. Full timed duel not rerun. No deployment.
