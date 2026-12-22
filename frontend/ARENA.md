# CodeKar on localhost

Run from the repository root on Windows with Node 24, Maven, JDK 21+, Python 3.14 with pywin32, and MSYS2 MinGW-w64 GCC/G++ on PATH. The first setup copies the local runtimes to %LOCALAPPDATA%\CodeKar\toolchain-v1 with read and execute access for AppContainers. Run prepare.py again after changing toolchains.

```powershell
Set-Location frontend
npm.cmd ci
python -m pip install pywin32==312
python -B arena/prepare.py
npm.cmd run build
npm.cmd test
npm.cmd run test:native
Set-Location ../backend
mvn.cmd "-Dspring.profiles.active=local" test
mvn.cmd -DskipTests package
java -jar target/backend-0.0.1-SNAPSHOT.jar --spring.profiles.active=local,play
```

Visit http://127.0.0.1:8094/#home. Stop the running preview before starting another. Use the backend directory as the working directory. The local profile alone uses disposable H2 and in-memory arena data. Adding play stores account data, submission history, registered players' stats, and account-only rooms including messages under ~/.codekar. Protect this directory as private local data. Restarting requires a new login. Guest profiles, attempts and rooms stay temporary. Drafts persist on this device by user, problem and language.

## Practice and play

- Choose a language and implement the supplied solve function. The server runs the six problems in JavaScript, Python, C17, C++17 or Java. Java uses a static Solution.solve. C arrays have explicit lengths. Java, C and C++ get a Node type for Tree Depth. Python and JS get nested arrays. Extra output can invalidate a solution.
- Use two different signed-in accounts to play locally. Guest Mode simulates opponents in the current tab. Choose Find a local opponent in both tabs, or create a private room and join by code. Only the players in a match receive its messages. Use the bracket to revisit a previous conversation.
- Last seat starts the clock. First fully graded pass wins. At timeout the best partial score wins. Tied duels draw and tied bracket matches get two extra minutes. The server verifies the round again after grading. Rooms expire after 24 hours. A player can rejoin by code with the same account.
- Weekly and monthly heats fill on demand. The opening problem rotates each UTC week or month. College cups are named private brackets. Rankings and badges are local. No public network matchmaking, college verification or prize payments.
- Analytics use the latest 3,000 graded attempts per identity. Time is a browser estimate of active visible editor time up to submission, excluding idle periods over a minute.

## Development

Run npm.cmd run build from frontend after source changes. With Spring on port 8094, use npm.cmd run test:e2e for Playwright smoke tests and node baseline.mjs checks for captures. Use npm.cmd run typecheck, npm.cmd run lint, npm.cmd run format:check and npm.cmd run unit for the strict TypeScript migration.

- React mounts src/App.tsx via Vite at js/arena.js. Scene.tsx manages the canvas. Monaco loads on demand.
- The local Spring controller serializes room updates through arena/worker.mjs. JavaScript uses QuickJS WebAssembly. Two native grading jobs may run concurrently outside the match lock. The Python launcher runs compiler and solution processes in temporary Windows AppContainers and Job Objects with restricted capabilities, output and execution limits. Native suites use one process per submission and a one-second execution deadline plus separate compile time.
- For trusted local use only. These small fixed tests and Windows limits do not constitute a hardened public judging service or anti-cheat system. Keep the server bound to loopback. Internet use needs separate infrastructure, quotas and security review.

