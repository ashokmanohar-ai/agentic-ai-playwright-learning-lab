# Phased roadmap

| Phase | Scope | Exit criteria | Measures |
|---|---|---|---|
| 1. Controlled execution | Local app, UI/API/E2E, evidence, prerequisite validation | All suites reproducible without AI; no external writes | Pass reliability, flake rate, evidence completeness |
| 2. Framework and planning | Agent contracts, traceable scenario plan, Page Objects, assistant prompts | 100% criterion links; generation gate audited | Authoring time, review findings, reuse |
| 3. Governance and memory | Project-isolated RAG, model evals, feedback, cost telemetry | Leakage tests pass; groundedness and budget thresholds agreed | Precision/recall, quality score, tokens/cost |
| 4. Bounded healing and scale | Reviewed healing workflow, wider CI templates, observability | False-heal rate below threshold; rollback tested; owners trained | MTTR, maintenance effort, adoption, cost efficiency |

## Ownership model

- QE architecture owns standards, reference patterns, and quality gates.
- Product teams own journeys, data, environment access, and automation changes.
- Security owns data classification, provider approval, secrets, and production boundaries.
- Platform engineering owns CI runners, identities, retention, and observability.
- Business/product owners approve consequential scenario scope and production-like actions.

## Pilot decision

Start with one stable, high-value, non-destructive journey. Exit the pilot only when reliability, evidence, maintenance, authoring time, security findings, token/cost, and stakeholder adoption are measured against an agreed baseline. A demo alone is not an adoption decision.
