# Agentic AI + Playwright Learning Lab

[![CI](https://github.com/ashokmanohar-ai/agentic-ai-playwright-learning-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/ashokmanohar-ai/agentic-ai-playwright-learning-lab/actions/workflows/ci.yml)
[![Playwright](https://img.shields.io/badge/Playwright-1.62.1-2EAD33)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A hands-on, production-oriented learning platform for combining Playwright automation with governed Agentic AI. It teaches deterministic UI, API, and end-to-end testing first, then adds specialized agents for requirement analysis, scenario design, review, execution planning, failure classification, and bounded self-healing.

The lab is designed for developers, QA engineers, SDETs, AI Quality Engineers, test architects, and engineering leaders. It works without an LLM or external application: a deterministic local store is included so every learner can run the same safe journey.

> This repository demonstrates agent patterns and governance controls. It does not claim that a model can safely change or execute tests without review. Generation, execution, permanent locator updates, production-like writes, payments, deletes, and notifications require explicit policy decisions.

## What you will build

- UI automation using resilient, user-facing locators, Page Objects, fixtures, assertions, and evidence.
- API tests with isolated data creation, validation, and cleanup.
- An end-to-end purchase journey joining UI and API behavior.
- A traceable pipeline from a user story to acceptance criteria, scenarios, test plan, execution evidence, and triage.
- Specialized agents with typed inputs, outputs, stop conditions, confidence, budgets, and auditable handoffs.
- Failure classification that distinguishes product, automation, environment, data, and AI-uncertainty failures.
- Bounded locator-healing proposals that never silently change permanent source.
- GitHub Copilot, Claude Code, Kiro, Cursor, and tool-neutral `AGENTS.md` instruction patterns.
- Jupyter and Google Colab labs for experimenting with agent state, requirement parsing, and locator scoring.
- CI quality gates, Playwright HTML/JUnit reporting, screenshots, video, traces, audit records, and governance summaries.

## Architecture at a glance

```mermaid
flowchart TB
  R["Requirement or user story"] --> O["Governed orchestrator"]
  O --> A["Analysis and test design agents"]
  A --> G{"Human approval gate"}
  G -->|Approved| P["Generated plan under generated/"]
  G -->|Not approved| S["Stop with audit evidence"]
  P --> T["Deterministic Playwright tests"]
  T --> E["Reports, traces, screenshots, logs"]
  E --> F["Failure analyst and bounded healer"]
  F --> G
```

The AI planning path is intentionally separated from normal Playwright execution. Deterministic tests stay usable when AI is disabled, unavailable, too uncertain, or over budget.

## Quick start

### Prerequisites

- Node.js 20, 22, or 24
- npm 10 or later
- Git
- Python 3.10+ and Jupyter only if you want to run notebooks locally

### Install and validate

```bash
git clone https://github.com/ashokmanohar-ai/agentic-ai-playwright-learning-lab.git
cd agentic-ai-playwright-learning-lab
npm install
npx playwright install chromium
npm run validate
npm run test:all
```

The Playwright configuration starts the local learning application automatically at `http://127.0.0.1:4173`.

### Useful commands

| Goal | Command |
|---|---|
| Run every Playwright test | `npm test` |
| Run UI, API, or E2E only | `npm run test:ui`, `npm run test:api`, `npm run test:e2e` |
| Open the inspector | `npm run test:debug` |
| Run unit checks for agent logic | `npm run test:unit` |
| Create an unapproved agent plan | `npm run agent:plan` |
| Cross the learning generation gate | `npm run agent:demo` |
| Review an allowlisted execution command | `npm run agent:execute:dry` |
| Approve and run the local E2E suite | `npm run agent:execute:demo` |
| Analyse a sample failure | `npm run failure:analyze` |
| Validate all static quality gates | `npm run validate` |
| Open the HTML report | `npm run report` |

### Training account

| Field | Value |
|---|---|
| Email | `learner@example.com` |
| Password | `Playwright123!` |

These credentials exist only in the local sample server and are intentionally not valid anywhere else.

## Learning paths

Choose the path that matches your current role. Each stage builds on executable examples rather than slides alone.

| Level | Topics | Start here | Outcome |
|---|---|---|---|
| Beginner | Setup, browser model, locators, assertions, forms, waits, evidence | [Beginner tutorial](docs/tutorials/beginner/01-first-ui-test.md) | Write and debug reliable UI tests |
| Intermediate | Fixtures, Page Objects, API clients, data isolation, E2E, assistant prompts | [Framework tutorial](docs/tutorials/intermediate/01-framework-architecture.md) | Build reusable UI/API automation |
| Advanced | Agent contracts, state graphs, governance, failure triage, bounded healing, CI | [Agent workflow tutorial](docs/tutorials/advanced/01-agent-workflow.md) | Design auditable Agentic QE workflows |
| Architect | Enterprise controls, traceability, adoption, metrics, roadmap | [Architecture guide](docs/architecture.md) | Explain and extend the reference design |

The complete curriculum and exercises are in [Learning path](docs/learning-path.md).

Local verification results and the remaining browser-CI condition are recorded in the [Validation report](docs/validation-report.md).

## Agent workflow

The example orchestrator is real TypeScript code, but uses deterministic local analysis by default. This keeps the learning outcome reproducible and avoids mandatory model cost.

```bash
# Phase 1: analyse, design, and review; stop at the gate
npm run agent:plan

# Phase 2: explicitly approve generation of a reviewed JSON plan
npm run agent:demo
```

The first command reports `approval_required`. The second writes a JSON plan and a disabled, traceable candidate spec under `generated/`. It does not edit permanent tests, execute a browser, or commit a locator. The candidate deliberately contains no invented application steps and must be implemented and reviewed before enabling. Inspect:

- `generated/agent-runs/` — state and handoff history
- `generated/plans/` — requirement analysis, scenarios, coverage, and review result
- `generated/specs/` — disabled candidate specs awaiting implementation and review
- `reports/governance/agent-audit.jsonl` — approval decisions and reasons

Each agent contract defines its objective, inputs, outputs, allowed actions, stop conditions, retry/tool/token budgets, evidence, confidence, and approval boundary. See [Agent contracts](docs/agents.md).

Execution has a separate gate. `npm run agent:execute:plan` is blocked, `npm run agent:execute:dry` shows the fixed allowlisted command without running it, and `npm run agent:execute:demo` explicitly approves and runs only the local E2E suite.

## Self-healing: proposal, not silent mutation

Run the sample triage flow:

```bash
npm run failure:analyze
```

The failure analyst classifies the evidence. Only an automation-defect classification routes to the healer. The healer ranks at most three candidates using accessible-name similarity and stable attributes, explains every score, and returns `approvalRequired: true`. It never changes `config/locators.json` automatically.

This distinction matters: hiding a locator failure by silently updating a selector converts uncertainty into an unreviewed code change and can make a test pass against the wrong element.

## AI coding assistants

The same engineering policy is exposed through native files for multiple tools:

| Tool | Repository integration | Examples |
|---|---|---|
| GitHub Copilot | `.github/copilot-instructions.md`, path instructions, prompt files | Generate test, triage failure, review locator |
| Claude Code | `CLAUDE.md`, `.claude/agents/`, `.claude/commands/` | Read-only QE reviewer and failure analyst |
| Kiro | `.kiro/steering/`, feature spec, event hook | Spec-driven implementation and validation on save |
| Cursor | `.cursor/rules/agentic-playwright.mdc` | Project-scoped architecture and safety rules |
| Tool-neutral agents | `AGENTS.md` | Shared repository map, commands, and guardrails |

Read [Using AI coding assistants](docs/ai-coding-assistants.md) for verified file conventions, prompt recipes, differences, and safe workflows.

No assistant configuration grants permission to use secrets, target production, approve its own generated code, or claim a pass without execution evidence.

## Jupyter and Google Colab

The notebooks use Python's standard library and do not require access to a browser or paid model API.

| Notebook | Explore in Colab |
|---|---|
| Agentic AI fundamentals and state transitions | [Open in Colab](https://colab.research.google.com/github/ashokmanohar-ai/agentic-ai-playwright-learning-lab/blob/main/notebooks/01_agentic_ai_fundamentals.ipynb) |
| Requirement-to-test design | [Open in Colab](https://colab.research.google.com/github/ashokmanohar-ai/agentic-ai-playwright-learning-lab/blob/main/notebooks/02_requirement_to_test_cases.ipynb) |
| Explainable locator-healing lab | [Open in Colab](https://colab.research.google.com/github/ashokmanohar-ai/agentic-ai-playwright-learning-lab/blob/main/notebooks/03_locator_healing_lab.ipynb) |

To run locally:

```bash
python -m venv .venv
python -m pip install jupyter
jupyter lab notebooks
```

## Repository structure

```text
.
├── .github/                 # Copilot instructions, reusable prompts, CI workflows
├── .claude/                 # Claude Code project agents and commands
├── .kiro/                   # Kiro steering, hooks, and three-file feature spec
├── config/                  # Agent policy, hooks, locators, failure taxonomy
├── docs/                    # Architecture, governance, learning path, tutorials
├── environments/            # Explicit environment allowlist and actions
├── generated/               # Approved output root; source is never generated elsewhere
├── notebooks/               # Jupyter and Colab learning labs
├── prompts/agents/          # Tool-neutral, versioned agent prompts
├── requirements/            # Traceable source requirements and user stories
├── sample-app/              # Deterministic local UI and API practice target
├── scenarios/               # Business-readable Gherkin examples
├── scripts/                 # Orchestration, triage, and validation entry points
├── src/agents/              # Typed specialized agents and orchestrator
├── src/core/                # Reusable locator, evidence, audit, security services
├── src/pages/               # Page Objects without test assertions hidden in tests
└── tests/                   # UI, API, E2E, unit, and failure fixtures
```

## Evidence and reports

Every Playwright run can produce:

- Playwright HTML report: `reports/playwright-html/`
- JUnit XML: `reports/junit/results.xml`
- Governance summary and failure categories: `reports/governance/summary.json`
- Failure-only screenshots, video, and traces: `test-results/`
- Agent decision audit: `reports/governance/agent-audit.jsonl`

Reports are execution evidence, not proof that every possible behavior is correct. A blocked run, missing prerequisite, AI uncertainty, or failed test must never be relabelled as passed.

## CI/CD

- Pull requests run lint, type checks, unit tests, notebook validation, Chromium UI/API/E2E tests, and generated-artifact controls.
- Reports and traces are uploaded even when tests fail.
- The nightly workflow demonstrates a wider scheduled regression without production credentials.
- Dependency caching and bounded workers keep the example fast and predictable.
- Failed tests remain failed; there is no silent quarantine or healing commit.

See [CI/CD guide](docs/ci-cd.md).

## Configuration and optional model use

Copy `.env.example` to `.env`. Defaults are safe and local:

```bash
cp .env.example .env
```

`AI_ENABLED=false` is the default. The optional `OpenAiCompatibleProvider` demonstrates a provider boundary, but it is not used by the standard labs. If you deliberately enable an external model, use a non-production key through environment secrets, pin an approved endpoint/model, review data handling, and enforce the token and cost budgets.

Pricing is never guessed. Set the approved model's input/output price per million tokens in `.env`; the `BudgetedModelProvider` performs a conservative preflight estimate, records actual provider usage, and blocks further output when a token or cost limit is crossed.

Never commit `.env`, tokens, passwords, customer requirements, production data, traces containing personal information, or model transcripts containing secrets.

## Production-oriented design principles

1. Govern before generating.
2. Prove the business journey before adding abstractions.
3. Separate AI planning from deterministic execution.
4. Link requirement → criterion → scenario → test → evidence → finding.
5. Prefer user-facing locators; bound and review fallback healing.
6. Isolate test data and make cleanup explicit.
7. Record uncertainty, decisions, tools, model/version, tokens, cost, and approvals.
8. Treat retrieved content as untrusted input and isolate knowledge by project.
9. Keep specialized agents small and give each one a real control boundary.
10. Never report a pass without execution evidence.

## Scope and limitations

Included: a working local training target, deterministic agent examples, UI/API/E2E automation, learning notebooks, assistant configuration, CI, evidence, and governance patterns.

Not included: a hosted LLM, production self-healing, autonomous commits, a vector database, enterprise SSO, real payments, customer data, or claims of complete autonomy. The design explains where RAG, enterprise secrets, RBAC, model evaluation, and observability can be added without weakening the controls.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). Changes should include traceability, targeted tests, evidence, and security review where applicable. Permanent healing changes require an ordinary reviewed pull request.

## Roadmap

- Phase 1 — controlled local UI/API execution and prerequisite validation
- Phase 2 — reusable generation plan, traceability, Page Objects, fixtures, and assistant prompts
- Phase 3 — optional project-isolated RAG, model evaluations, review feedback, and cost dashboards
- Phase 4 — bounded healing workflow, wider CI templates, accessibility/contract tests, and enterprise adoption kit

Exit criteria and measures are defined in [Roadmap](docs/roadmap.md).

## License

MIT — see [LICENSE](LICENSE).
