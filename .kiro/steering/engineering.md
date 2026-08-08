# Engineering guidance

Read `AGENTS.md`, `docs/architecture.md`, and `docs/governance.md`.

Use TypeScript strict mode. Keep `src/core/` application-neutral, Page Objects focused on domain actions, assertions visible in tests, data isolated, and locators semantic. Never use fixed waits.

Preserve environment allowlists, redaction, prompt-injection checks, transition/tool/token/cost budgets, output-root checks, and human approval for generation, execution, and permanent healing.

Run `npm run validate` plus the smallest affected Playwright suite. Do not infer results or silently update failing expectations.
