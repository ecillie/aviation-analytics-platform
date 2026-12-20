# aviation-analytics-platform

Full-stack aviation analytics platform integrating U.S. airline pricing, route competition, flight delay prediction, and operational data into a unified interface.

## Quick start

The web app is in `web/` (Next.js, Node 22, npm):

```bash
cd web
npm ci
npm run dev
```

## Where to look

| Topic | Read |
| --- | --- |
| Branch flow, releases, and CI | [docs/ci-cd.md](docs/ci-cd.md) |
| Web app notes | [web/README.md](web/README.md) |

Feature branches start from `dev` and every feature PR targets `dev`.

## Repository map

| Location | Purpose |
| --- | --- |
| `web/` | Next.js app |
| `docs/` | Project documentation |
| `.github/workflows/` | CI and release automation |
