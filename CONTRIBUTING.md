# Contributing

Thank you for improving the learning lab. Keep contributions small, traceable, safe, and executable.

## Development workflow

1. Create a focused branch.
2. Link the change to a requirement, exercise, or issue.
3. Add or update the smallest meaningful tests.
4. Run `npm run validate` and the affected Playwright suite.
5. Inspect the Playwright and governance evidence.
6. Open a pull request describing scope, risk, verification, and rollback.

## Standards

- Use TypeScript strict mode and explicit types at agent boundaries.
- Prefer `getByRole`, `getByLabel`, and `getByTestId` over CSS/XPath.
- Keep application-specific logic out of `src/core/`.
- Never use fixed sleeps; wait for observable states.
- Isolate generated content under `generated/`.
- Do not commit secrets, `.env`, test evidence containing personal data, or customer content.
- Do not make self-healing changes without evidence and human review.
- Do not hide failed or flaky tests by changing expected results or adding broad retries.

## Pull-request evidence

Include:

- commands run and their result;
- requirement and acceptance-criterion links;
- report, trace, screenshot, or log path when behavior changed;
- security and data-impact notes;
- rollback plan;
- AI model/provider and token/cost usage if AI generated material was used.

## Commit convention

Use a short conventional prefix such as `feat:`, `fix:`, `docs:`, `test:`, or `chore:` followed by an imperative summary.
