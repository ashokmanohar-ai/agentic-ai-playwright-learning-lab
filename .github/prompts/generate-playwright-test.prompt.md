---
description: Design and implement a traceable Playwright test from an approved requirement.
---

Read `AGENTS.md`, `docs/architecture.md`, and the requirement supplied by the user.

First return a plan with confirmed facts, assumptions, blockers, requirement-to-scenario mapping, test type, data, environment, files to change, risks, and verification commands. Stop for clarification if acceptance criteria or allowed actions are unclear.

After the plan is approved, implement the smallest deterministic test. Prefer existing fixtures, Page Objects, API clients, and locator registry. Do not add an external target, secret, fixed wait, silent retry, production action, or unreviewed healing behavior.

Run `npm run validate` and the smallest relevant Playwright suite. Report the actual result and evidence; never infer a pass.
