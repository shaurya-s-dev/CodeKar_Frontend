# CodeKar practice integration

Based on `upstream/main` (`a7765a7`). The frontend uses same-origin Spring endpoints. Review `frontend/` and `backend/` separately. The backend changes are required for static hosting, database authentication, and account-specific submissions.

## Local run

With JDK 21 and Maven installed, run these commands from the checkout root in PowerShell.

    cd backend
    mvn test
    mvn spring-boot:run "-Dspring-boot.run.profiles=local"

Open `http://127.0.0.1:8094/` and create a disposable account. If the port is in use, append `"-Dspring-boot.run.arguments=--server.port=8097"` and open port 8097. The `local` profile uses sample problems and a temporary H2 database. Restarting clears local data. Never point this profile at an external database.

Monaco assets are bundled. To rebuild after editing `frontend/src`, run `npm ci` and `npm run build` in `frontend` before starting Spring.

## Merge conflicts with upstream/main

Compared to `upstream/main` (`a7765a7`), the `frontend` branch touches 35 files across `backend/` and `frontend/`. Expect merge conflicts in the following areas when rebasing or merging with `upstream/main`:

- **Removed upstream compiler/execution classes**: `OnlineCompilerClient.java`, `OnlineCompilerController.java`, `CodeExecutionService.java`, `CodeExecutionRequestDTO.java`, `CodeExecutionResponseDTO.java`, `RestClientConfig.java`, and `CustomUserDetailService.java` were removed in favor of `ArenaController.java` + `frontend/arena/worker.mjs`.
- **Moved/rewritten security**: `config/security/SecurityConfig.java` and `config/security/jwtAuthenticationFilter.java` moved to `com.codekar.backend.config`.
- **Modified backend files**: `backend/pom.xml` (static resource copying), `SubmissionController.java`, `SubmissionService.java`, `RegisterRequestDTO.java`, `CreateSubmissionDTO.java`, `SubmissionListItemDTO.java`, `ProblemEntity.java`, `UserEntity.java`, `GlobalExceptionHandler.java`, `AuthService.java`, and `application*.properties`.
- **Frontend**: `frontend/index.html`, `frontend/css/*`, `frontend/js/api.js`, and `frontend/src/*` replace the legacy `script.js` / unbundled setup.

## API mismatches

- **Submission creation vs. judging**: `POST /api/problems/{slug}/submissions` returns `201` with no verdict or submission ID (`frontend/js/api.js` enforces `201` and returns void). Actual code execution and verdict grading run through `POST /api/arena` (`{ action: "attempt", ... }`), which delegates to `frontend/arena/worker.mjs`.
- **History list lacks `problemSlug`**: `GET /api/users/me/submissions` returns submission IDs, language, and verdict without `problemSlug`. The frontend batches `GET /api/submissions/{id}` requests to resolve problem titles.
- **Unimplemented backend features**: Google OAuth and published public profiles are not yet implemented on the backend (the Google sign-in button is disabled in the UI, and profile cards are local/sample).
- **Problem catalog sync**: The frontend bundles problem contracts (`js/contracts.js`) and local arena cases (`arena/cases.mjs`) separately from `PracticeFixtures.java` in `backend/`. Adding problems on the frontend requires keeping backend fixtures/DB in sync when running authenticated judging.

## Security issues and hardening notes

- **`/api/arena` is `permitAll()` in `SecurityConfig.java`**: `POST /api/arena` is open in Spring Security (`SecurityConfig.java`), so room/guest/account validation relies on `ArenaController` and `worker.mjs` rather than Spring Security filters.
- **Stateless JWT logout**: `POST /api/auth/logout` clears the in-memory token in the browser, but the JWT remains valid until its `exp` timestamp because there is no server-side token revocation list.
- **CSP `'unsafe-inline'` styles**: `SecurityConfig.java` allows `style-src 'self' 'unsafe-inline'` for Monaco and component styles; `script-src` is strictly `'self'`.
- **Local-only sandbox**: As documented in `frontend/ARENA.md`, the QuickJS WebAssembly runner and Windows AppContainer/Job Object sandbox (`arena/sandbox.py`, `arena/runner.py`) are for trusted local use only. Keep the server bound to loopback (`127.0.0.1`) until hardened container isolation, rate limits, and quotas are added.

## Before deployment

Use the normal PostgreSQL profile without local fixtures. Supply `CODEKAR_DB_PASSWORD` and `CODEKAR_JWT_SECRET` through the environment. Use fresh credentials and a random signing secret of at least 32 bytes. Review schema changes, configure HTTPS and request limits, and verify PostgreSQL behavior before release.
