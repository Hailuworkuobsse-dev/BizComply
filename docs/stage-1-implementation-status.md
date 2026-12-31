# BizComply Frontend — Stage 1 Implementation Status

**Branch:** `feat/stage-1-frontend-foundation`  
**Scope:** Foundation correction, localization infrastructure, API safety, and automated utility tests.

## Delivered

- Shared API-origin normalization with HTTP(S)-only validation.
- Rejects API origin credentials, query strings, and fragments.
- API client validates paths, disables caching for private requests, applies a timeout, and normalizes network failures.
- API client forwards only the explicitly configured session cookie rather than every incoming cookie.
- Login proxy validates JSON object input, uses the normalized origin, disables caching, and relays upstream session cookies.
- Centralized English and Amharic message catalog for initial authentication controls.
- Language preference persists in local storage and a non-sensitive preference cookie; document language updates after hydration.
- Node built-in tests cover API-origin normalization and invalid origin rejection.
- CI now runs the utility test suite before lint, type-check, and build.

## Configuration

Set `BIZCOMPLY_API_URL` to the backend HTTP(S) origin. Set `BIZCOMPLY_SESSION_COOKIE_NAME` to the exact session cookie name issued by the backend. The name is intentionally not guessed. Until the backend session cookie name is agreed and configured, authenticated server-side requests will not forward a session cookie.

## Remaining limitations

- The backend and validated OpenAPI specification are still absent.
- Login cookie attributes and CSRF policy require end-to-end agreement with the backend.
- Language catalogs cover initial authentication controls, not the full application.
- Browser integration, component, and end-to-end tests are not yet present.
- Full product workflows are outside Stage 1.

## Validation

CI is the authoritative validation source. Record the results from the branch workflow; do not infer success from source changes.
