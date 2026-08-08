# Reference architecture

## Purpose

This architecture keeps Playwright execution deterministic while allowing AI to assist with bounded planning, generation, review, and triage. It uses a modular monolith because the learning project does not need independent services or distributed deployment.

## Logical layers

| Layer | Responsibilities | Main paths |
|---|---|---|
| Inputs | Requirements, criteria, Gherkin, environment policy | `requirements/`, `scenarios/`, `environments/` |
| Orchestration | State transitions, budgets, approvals, handoffs | `src/agents/orchestrator.ts` |
| Test intelligence | Analysis, design, review, failure classification, healing proposal | `src/agents/` |
| Automation | UI, API, E2E tests and application adapters | `tests/`, `src/pages/`, `src/api/` |
| Reusable core | Locators, audit, redaction, security, traceability | `src/core/` |
| Governance | Policies, hooks, allowlists, approvals, budgets | `config/`, `docs/governance.md` |
| Delivery | CI, reports, evidence, contribution gates | `.github/workflows/`, `reports/` |

## State and approval model

```mermaid
stateDiagram-v2
  [*] --> Analyse
  Analyse --> Blocked: Missing criteria
  Analyse --> SecurityReview: Structured requirement
  SecurityReview --> Blocked: Injection or environment risk
  SecurityReview --> Design: Approved
  Design --> QualityReview
  QualityReview --> Blocked: Coverage or quality gap
  QualityReview --> ApprovalRequired: Review passed
  ApprovalRequired --> PlanWritten: Human approval
  ApprovalRequired --> [*]: No approval
  PlanWritten --> [*]
```

Execution is a separate consequential action. The learning CLI currently generates a reviewed plan only. A future executor must require `ALLOW_AGENT_EXECUTION=true`, an allowlisted environment, an approved scenario set, and a bounded command template before invoking Playwright.

## Agent handoff contract

Every agent returns a typed handoff containing:

- source and destination agent;
- status and summary;
- structured output;
- evidence references;
- confidence;
- budget use through shared context.

The orchestration loop caps transitions and refuses output outside `generated/`. This is a small state graph, not a collection of disconnected prompts.

## Test architecture

```mermaid
flowchart LR
  S["Specs"] --> X["Typed fixtures"]
  X --> P["Page objects"]
  X --> C["API clients"]
  P --> L["Locator manager"]
  C --> A["Local API"]
  L --> U["Local UI"]
  X --> R["Reports and evidence"]
```

Page Objects expose domain actions. Assertions that describe the business outcome remain visible in tests. `BasePage` and `LocatorManager` are application-neutral. API clients throw on unexpected transport behavior but let tests assert expected negative responses.

## Failure workflow

1. Preserve the original error, trace, screenshot, video, logs, and request evidence.
2. Classify it as application, automation, environment, data, AI uncertainty, or unknown.
3. Route only likely automation locator defects to the healer.
4. Rank no more than three candidates using explainable features.
5. Require human review before changing the locator registry.
6. Run the original scenario plus a relevant negative test.
7. Merge through the ordinary pull-request process and retain rollback information.

## Extension points

- Replace the deterministic analysis with an approved `ModelProvider` while preserving schemas and budgets.
- Add project-isolated RAG behind a retrieval interface; return source IDs and scan retrieved text as untrusted input.
- Add accessibility, visual, contract, or lightweight performance checks only when justified by requirements.
- Add Cucumber.js step execution if business users need executable Gherkin; the included feature file currently demonstrates traceability without duplicating the Playwright runner.
- Add provider-specific telemetry adapters while keeping deterministic tests independent of the provider.

## Deliberate non-goals

- Autonomous production execution
- Silent self-healing
- Automatic commits or pull-request approval
- Real credentials, customer data, payments, notifications, or destructive flows
- A claim that multiple prompts alone constitute autonomous multi-agent behavior
