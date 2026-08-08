# Copilot repository instructions

This repository is a TypeScript Playwright learning platform with a deterministic local store and governed Agentic AI examples.

## Build and validation

Use Node.js 20–24. Run `npm install` before validation and `npx playwright install chromium` before browser tests. Use:

- `npm run validate` for ESLint, TypeScript, unit, notebook, and generated-artifact checks.
- `npm run test:ui`, `npm run test:api`, or `npm run test:e2e` for a targeted browser suite.
- `npm run test:all` for all unit and Playwright tests.

The Playwright web server starts `sample-app/server.ts` automatically. Do not replace it with an external target.

## Architecture

- `src/core/`: reusable application-neutral services.
- `src/pages/` and `src/api/`: local-store adapters.
- `src/agents/`: typed specialized agents and the governed state graph.
- `tests/`: executable UI, API, E2E, and unit assertions.
- `config/`: versioned policy, locator, hook, and taxonomy data.
- `requirements/` and `scenarios/`: source traceability.
- `generated/`: only permitted generated-output root.

## Rules

- Plan and show acceptance-criterion mapping before generating a test.
- Do not invent credentials, endpoints, selectors, data, approvals, or execution results.
- Keep deterministic Playwright execution independent of optional AI providers.
- Prefer role, label, and test-id locators; never add fixed waits.
- Keep tests isolated and parallel-safe, with `finally` cleanup for created API data.
- Preserve prompt-injection scanning, redaction, budgets, environment allowlists, and human gates.
- Never auto-commit a healing proposal or convert a failure into a pass.
- Do not introduce production actions, payments, notifications, broad deletes, or real secrets.
- Run the smallest relevant test and report actual evidence paths.

Read `AGENTS.md`, `docs/architecture.md`, and `docs/governance.md` when a task affects agents, policy, execution, or healing. Trust these instructions unless validation proves that they are stale.
