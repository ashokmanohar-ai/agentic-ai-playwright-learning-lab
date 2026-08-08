# Learning path and exercises

## Beginner — deterministic Playwright foundations

1. Install Playwright and start the local app.
2. Run `tests/ui/login.spec.ts` and inspect the HTML report.
3. Replace an invalid CSS selector with a role or label locator.
4. Add a form-validation test without using a fixed wait.
5. Force an assertion failure and open its screenshot and trace.

Exit criteria: you can explain auto-waiting, web-first assertions, locator strictness, fixture isolation, and the difference between a test failure and a runner failure.

## Intermediate — scalable UI/API architecture

1. Trace a test through fixture → Page Object/API client → local app.
2. Add an API boundary case and clean up any created resource.
3. Add an E2E scenario that verifies an observable business outcome.
4. Add a locator to the registry and a Page Object action.
5. Invoke one reusable prompt from your preferred coding assistant and review its patch.

Exit criteria: the suite is parallel-safe, does not use fixed sleeps, keeps reusable core independent, and produces useful evidence.

## Advanced — Agentic AI quality engineering

1. Run the agent workflow without approval and explain why it stops.
2. Inspect every handoff, confidence value, criterion link, and audit event.
3. Add a low-confidence requirement and design a clarification state.
4. Run failure analysis, compare classification evidence, and challenge the recommendation.
5. Add a candidate scoring feature and test false-positive behavior.
6. Design an execution agent whose commands are allowlisted and parameterized rather than model-generated shell text.

Exit criteria: you can distinguish a scripted pipeline, an LLM call, and an auditable agent workflow; you can identify where autonomy must stop.

## Architect — enterprise adoption

1. Define personas, environments, prohibited actions, retention, and approval owners.
2. Add one-to-one traceability from a sample user story through CI evidence.
3. Propose a tenant-isolated RAG boundary and leakage tests.
4. Define model quality, reliability, coverage, MTTR, flake, cost, and adoption measures.
5. Write a pilot exit decision with risks, rollback, and ownership.

Exit criteria: architecture and operating model are reviewable by QA, engineering, security, platform, and business stakeholders.
