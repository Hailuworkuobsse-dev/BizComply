# BizComply Frontend — Stage 2 Implementation Status

**Branch:** `feat/stage-2-auth-workspace-shell`  
**Scope:** Session-aware workspace shell, protected route entry, responsive navigation and honest module placeholders.

## Delivered

- Added a persistent responsive workspace shell with desktop sidebar, mobile navigation, account identity display and language switch.
- Added server-side current-session verification through the documented `GET /api/v1/auth/me` contract.
- Redirects an unauthenticated (HTTP 401) request to the login screen.
- Displays a non-sensitive service-unavailable state when the API cannot be reached or is not configured; it does not fabricate an authenticated identity or business data.
- Replaced the former API connectivity probe with a workspace overview and explicit module entry points.
- Added route placeholders for businesses, obligations, tasks, documents, calendar, assistant, team and settings. Each explains its implementation dependency and does not simulate live operations.
- Preserved backend authority: permissions, obligations, deadlines and compliance status are not calculated in the frontend.

## Integration requirements and limitations

- The backend must implement `GET /api/v1/auth/me` using the response envelope in `docs/api-design.md`.
- Configure `BIZCOMPLY_SESSION_COOKIE_NAME` to the exact session cookie issued by the backend.
- Login currently redirects to `/workspace`; this stage does not implement a complete redirect allowlist, registration, password recovery, session refresh or logout.
- The frontend has no validated OpenAPI document or deployed backend in this repository. A 401 route guard can only be verified end-to-end when the backend session contract is available.
- The UI permission list is not an authorization boundary. The backend must enforce tenant and resource permissions on every request.
- The selected active tenant is displayed for context only; tenant switching and business selection are not implemented.
- No business, compliance, task, deadline or document data is seeded or invented.

## Validation

Run the frontend CI checks: `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`. Do not describe the shell as end-to-end authenticated until integration tests run against the implemented backend.
