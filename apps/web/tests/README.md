# Frontend tests

The foundation uses Node.js built-in test runner for pure utility tests, avoiding an additional test runtime dependency at this stage.

Run `npm test`.

The current suite covers API-origin normalization only. As product workflows are implemented, add component tests with React Testing Library and browser-level Playwright tests. This suite is not a substitute for integration or end-to-end coverage.
