# Claude Code project guidance

Read `AGENTS.md` first. This is a TypeScript Playwright learning lab with deterministic local tests and governed agent examples.

Use `npm run validate` and the smallest relevant Playwright command. The test server is local and starts through `playwright.config.ts`.

Plan requirement-to-criterion coverage before changing automation. Keep generated content under `generated/`. Do not invent inputs or results, expose secrets, target production, execute consequential actions, approve your own generation, or write a locator healing proposal permanently.

Prefer role/label/test-id locators, web-first assertions, isolated data, bounded retries, typed handoffs, explicit confidence, and evidence-backed failure categories.

Use the project `qe-reviewer` and `failure-analyst` subagents for read-only review and triage. The main workflow remains responsible for reviewed edits and verification.
