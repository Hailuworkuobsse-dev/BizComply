# BizComply Web

Next.js App Router frontend for BizComply.

## Requirements
- Node.js 20.9 or later
- npm

## Setup
```bash
cd apps/web
cp .env.example .env.local
npm install
npm run dev
```

Set `BIZCOMPLY_API_URL` to the Express API origin. Set `BIZCOMPLY_SESSION_COOKIE_NAME` to the exact HTTP-only session cookie name issued by the backend. Do not guess the cookie name. Until it is agreed and configured, authenticated server-side requests will not forward a session cookie.

## Quality commands
- `npm run test` — Node built-in tests for pure API URL utility.
- `npm run lint` — ESLint.
- `npm run typecheck` — TypeScript.
- `npm run build` — production build.

## Current boundary
The repository does not yet contain the Express backend or a validated OpenAPI document. The login proxy and workspace API probe therefore cannot establish a working production session. The current language catalog covers the initial authentication experience, not the complete product.

## Security
The API client is server-only and forwards only the explicitly configured session cookie. Do not store long-lived tokens in browser storage. Agree cookie attributes, CSRF protection, CORS, and same-site deployment behavior with the backend before pilot use.
