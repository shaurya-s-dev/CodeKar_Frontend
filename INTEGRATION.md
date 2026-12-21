# CodeKar practice integration

Based on upstream/main a7765a7. The frontend uses same-origin Spring endpoints. Review frontend/ and backend/ separately. The backend changes are required for static hosting, database authentication and account-specific submissions.

## Local run

With JDK 21 and Maven installed, run these commands from the checkout root in PowerShell.

    cd backend
    mvn test
    mvn spring-boot:run "-Dspring-boot.run.profiles=local"

Open http://127.0.0.1:8094/ and create a disposable account. If the port is in use, append "-Dspring-boot.run.arguments=--server.port=8097" and open port 8097. The local profile uses four sample problems and a temporary H2 database. Restarting clears local data. Never point this profile at an external database.

Monaco assets are bundled. To rebuild after editing frontend/src, run npm ci and npm run build in frontend before starting Spring.

## API boundaries

The browser sends JSON to POST /api/auth/register and /api/auth/login. It holds the bearer token in memory and sends it on authenticated requests. Refreshing clears login and drafts. POST /api/auth/logout clears the browser session through the client. A previously issued token remains valid until expiry.

Practice loads GET /api/problems and GET /api/problems/{slug}. POST /api/problems/{slug}/submissions stores code in JS, PYTHON, JAVA, CPP or C. No judge runs. History uses GET /api/users/me/submissions and GET /api/submissions/{id}. Regular users cannot manage problems. Admin provisioning is outside this integration.

## Before deployment

Use the normal PostgreSQL profile without local fixtures. Supply CODEKAR_DB_PASSWORD and CODEKAR_JWT_SECRET through the environment. Use fresh credentials and a random signing secret of at least 32 bytes. Review schema changes, configure HTTPS and request limits, and verify PostgreSQL behavior before release.
