# BizComply Web

Next.js App Router frontend foundation for BizComply.

## Requirements
- Node.js 20.9 or later
- npm 10 or a compatible npm release

## Setup
```bash
cd apps/web
cp .env.example .env.local
npm install
npm run dev
```

Set `BIZCOMPLY_API_URL` to the origin of the Express API (for example, `http://localhost:4000`). The API must implement the contract in the repository's `docs/api-design.md`.

## Current implementation boundary
The repository initially contained product and architecture documentation only; no Express API, OpenAPI document, authentication implementation, or database-backed services were present. The landing page is usable. The sign-in form and workspace probe target proposed API operations but cannot complete a session until the backend is implemented and its cookie/CSRF behavior is aligned. No sample business, obligations, deadlines, or compliance scores are presented as live data.

## Commands
- `npm run dev`
- `npm run lint`
- `npm run typecheck`
- `npm run build`

## Security
The API client is server-only. Do not add long-lived authentication tokens to browser storage. Configure secure session cookies, CSRF protection, CORS, and same-site deployment behavior together with the backend before pilot use.
