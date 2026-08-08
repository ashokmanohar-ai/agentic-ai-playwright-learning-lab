# Design

Use a TypeScript modular monolith. Playwright Test starts a local Node HTTP application. Typed fixtures construct Page Objects and API clients. A stateful orchestrator routes deterministic specialized agents and writes approved output only under `generated/`.

```mermaid
flowchart TB
  I["Requirement"] --> O["Orchestrator"]
  O --> Q["Analysis, security, design, review"]
  Q --> G{"Approval"}
  G --> P["Generated plan"]
  P --> T["Playwright suites"]
  T --> E["Evidence and triage"]
```

Security boundaries: local-only environment allowlist, no external writes, no embedded secrets, prompt screening, redaction, bounded resources, and review-only healing.
