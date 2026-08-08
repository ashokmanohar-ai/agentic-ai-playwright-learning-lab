---
applyTo: "**/*.ts,playwright.config.ts"
---

Use TypeScript strict mode and explicit types at public and agent boundaries. Do not use `any`.

For Playwright tests, prefer `getByRole`, `getByLabel`, and stable `getByTestId` locators. Use web-first assertions and observable application states. Never use `waitForTimeout` or broad retries to hide a race.

Keep business assertions visible in specs. Put reusable actions in Page Objects and transport behavior in API clients. Keep `src/core/` free of local-store business logic.

Tests must be isolated and parallel-safe. Create unique data, clean up only data owned by the current test, and retain evidence on failure.

Agent changes must preserve structured handoffs, stop conditions, confidence, budgets, output-root checks, and independent approval gates.
