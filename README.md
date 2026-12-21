# CodeKar

Deployment snapshot of [CodeKar](https://github.com/shaurya-s-dev/CodeKar/tree/f1bcb82) with the practice frontend and Spring Boot source.

## Vercel

Import the repository root. The build copies only the browser assets into dist. Without a hosted API the site uses a browser-only demo with sample problems and submissions. No credentials are collected. Demo data resets on refresh or exit.

To enable accounts, practice and submissions, deploy the backend separately with PostgreSQL and set CODEKAR_API_ORIGIN in Vercel to its HTTPS origin without a path or trailing slash. Redeploy to apply the same-origin API rewrite. Keep database and signing secrets on the backend.

See [integration notes](INTEGRATION.md) for local development. Run npm test in frontend with Node 24 to check the API client.
