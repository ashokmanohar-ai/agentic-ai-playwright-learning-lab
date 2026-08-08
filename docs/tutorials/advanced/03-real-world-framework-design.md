# Advanced 3: real-world framework design

Before targeting a real system, capture project truth:

- business journey, personas, UI/API boundary, environment, and allowed actions;
- acceptance criteria, manual tests, OpenAPI, data requirements, and cleanup;
- SSO, OTP, CAPTCHA, WAF, payment, submission, notification, and production-data constraints;
- CI identity, network, secret store, concurrency, retention, and reporting needs.

## Two-phase adoption

Phase 1 validates prerequisites and executes only explicitly approved journeys. It produces evidence and identifies blockers without generating a broad framework.

The approval gate summarises results, gaps, proposed files, risks, and rollback. Phase 2 then evolves reusable automation through reviewable changes.

## Scaling choices

Use Playwright Test for primarily technical automation. Add Cucumber.js when business-readable executable Gherkin and reusable steps are genuinely required. Add RAG only when project knowledge exceeds prompt context or needs citations. Split services only when deployment or security boundaries justify distributed complexity.

## Exercise

Write an adoption proposal for one non-destructive pilot journey. Include owners, exit criteria, baseline measures, prohibited actions, evidence retention, cost budget, failure taxonomy, rollback, and the decision required at the end of the pilot.
