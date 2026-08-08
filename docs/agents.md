# Agent catalogue and contracts

Only roles with a distinct decision or control boundary are separate agents.

| Agent | Input | Output | Allowed actions | Stop conditions | Approval |
|---|---|---|---|---|---|
| Orchestrator | Shared context and policy | Audited state transitions | Route agents, enforce budgets, write within output root | Transition budget, block, missing approval | Generation and execution |
| Requirement Analyst | Requirement text | Persona, objective, criteria, risks, assumptions | Parse and structure local text | No acceptance criteria or ambiguity | Clarification when uncertain |
| Security Reviewer | Structured requirement and raw source | Findings and decision | Scan injection, validate environment | Any security finding | Human resolves finding |
| Test Designer | Requirement analysis | Traceable positive/negative plan | Create scenario plan | Coverage gap | Plan review |
| Locator Analyst | Supplied DOM facts and intent | Semantic locator proposal | Rank role/label/test-id strategies | Ambiguous or missing match | Locator selection |
| Automation Engineer | Approved test plan | Disabled candidate spec | Generate traceable draft under `generated/` | Missing approval or mapping | Implementation and enabling |
| Executor | Allowlisted suite and environment | Exit code and evidence paths | Run one fixed local npm command | Missing approval or non-local environment | Separate execution approval |
| Reviewer | Plan or healing proposal | Findings and quality score | Evaluate coverage and observability | Material quality finding | Approval for consequential changes |
| Failure Analyst | Error and evidence paths | Category, confidence, recommendation | Apply explainable taxonomy | Low confidence or missing evidence | Triage uncertainty |
| Healer | Failed locator intent and DOM candidates | Ranked proposal | Rank up to three candidates | No candidate above threshold | Permanent locator write |

`CI/CD Engineer`, `Documentation`, and `Observability` remain documented extension roles rather than autonomous runtime components. They should be separated only when they own a distinct permission or review boundary.

## Structured handoff

```ts
interface AgentHandoff<T> {
  from: AgentName;
  to: AgentName;
  status: 'completed' | 'blocked' | 'review_required';
  summary: string;
  output: T;
  evidence: string[];
  confidence: number;
}
```

## Shared budget

The context tracks transition count, tool-call count, input/output/total tokens, estimated cost, environment, and approved actions. The deterministic lab records zero token usage. A model-backed implementation must update usage from provider responses and stop before exceeding any configured limit.

## Multi-agent collaboration example

```mermaid
sequenceDiagram
  participant O as Orchestrator
  participant R as Requirement Analyst
  participant S as Security Reviewer
  participant D as Test Designer
  participant Q as Reviewer
  O->>R: Requirement and budget
  R-->>O: Criteria and risks
  O->>S: Raw and structured inputs
  S-->>O: Approve or block
  O->>D: Approved analysis
  D-->>O: Traceable plan
  O->>Q: Plan and quality gates
  Q-->>O: Findings and score
  O-->>O: Require human approval
```

## Exercise

Add a `FeasibilityAgent` only if it owns a real boundary: it may inspect a supplied DOM snapshot and OpenAPI document, but it must not browse an unknown target, invent selectors, or execute a test. Define its input schema, allowed tools, stop conditions, evidence, retry budget, and approval point before writing code.
