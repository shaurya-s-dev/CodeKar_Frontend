# CodeKar release and rollback

## Prerequisites

- Node 24, JDK 21+, Maven, Python 3.14 (`pywin32==312`), and MSYS2 MinGW-w64 GCC/G++ on `PATH` (for local Windows native judging).
- Set `CODEKAR_DB_PASSWORD` and `CODEKAR_JWT_SECRET` (32+ random bytes) in the target environment. Never commit secrets.
- Use the production PostgreSQL profile (`application.properties`), never `local` or `play` on a public host.

## Build and deploy steps

1. Verify frontend checks and build static assets:
   ```powershell
   cd frontend
   npm.cmd ci
   npm.cmd run typecheck
   npm.cmd run lint
   npm.cmd run format:check
   npm.cmd run unit
   npm.cmd test
   npm.cmd run build
   ```
2. On Windows hosts with native judging enabled, refresh the toolchain copy if compilers changed:
   ```powershell
   cd frontend
   python -B arena/prepare.py
   npm.cmd run test:native
   ```
3. Build and test the Spring Boot package (which copies `frontend/index.html`, `css/**`, `js/**`, and `assets/**` into `classpath:/static`):
   ```powershell
   cd ..\backend
   mvn.cmd test
   mvn.cmd -DskipTests package
   ```
4. Stop the previous server process and start the new JAR with production environment variables:
   ```powershell
   java -jar target\backend-0.0.1-SNAPSHOT.jar
   ```
5. Smoke-check `/health` (`GET /health`) and `/#home` (verify CSP header, no 404s on `js/arena.js`, `css/site.css`, or `assets/*.webp`).

## Static preview deploy (Vercel / CDN)

- `build-site.mjs` copies `frontend/` static files into `dist/` and sets `data-preview="true"` on `<html>` when `CODEKAR_API_ORIGIN` is unset.
- `vercel.mjs` runs `node build-site.mjs`, serves `dist/`, and rewrites `/api/*` only when `CODEKAR_API_ORIGIN` is configured.

## Rollback

1. Stop the running `backend-*.jar` process.
2. Check out the previous known-good commit or restore the previous `backend-0.0.1-SNAPSHOT.jar` artifact:
   ```powershell
   git checkout <previous-good-commit>
   ```
3. If rolling back from source, rebuild `frontend` (`npm.cmd ci && npm.cmd run build`) and `backend` (`mvn.cmd -DskipTests package`), then restart the JAR.
4. Note: `local,play` persists data under `~/.codekar`; production PostgreSQL schema changes must be backward-compatible or have a tested down-migration before rolling back code.
