# Governance, safety, and auditability

## Decision policy

The default policy is deny-by-default outside the local environment. It separates analysis, generation, execution, and permanent maintenance into different decisions.

| Action | Default | Required evidence |
|---|---|---|
| Parse a local example requirement | Allowed | Source path and scan result |
| Generate a JSON plan under `generated/` | Human approval | Analysis, coverage, review result |
| Execute approved local tests | Manual command | Environment health and selected specs |
| Change a permanent locator | Pull-request review | Failure evidence, candidate scores, targeted rerun |
| Production-like submit/delete/payment/notification | Prohibited in the lab | Not applicable |

## Security controls

- Environment allowlist: only `local` is configured.
- Least privilege: the sample app has no external network integration.
- Secrets: `.env` is ignored; logs redact common token, key, password, and email patterns.
- Prompt security: requirements and future RAG chunks are treated as untrusted input.
- Output confinement: generated paths are resolved and checked against `generated/`.
- Bounded autonomy: transitions, tool calls, retries, candidates, tokens, cost, and duration are capped.
- Human gates: generation, execution, and source maintenance are independent approvals.
- Evidence integrity: blocked/failed/uncertain outcomes cannot become passes.

## RAG safety extension

If retrieval is added:

1. Isolate collections by tenant and project.
2. Require source identifiers and citations for every retrieved chunk.
3. Enforce file type, size, malware, and content-policy checks at ingestion.
4. Remove secrets and personal data before embedding.
5. Scan retrieved content for instruction injection and keep it in a data-only channel.
6. Prevent one project from retrieving another project's chunks.
7. Log retrieval query, source IDs, model/prompt versions, decisions, tokens, and cost.
8. Evaluate precision, recall, groundedness, and leakage before enabling generation.

## Audit record

`AuditLogger` writes JSON Lines with timestamp, run ID, actor, action, decision, reason, and redacted metadata. Model-backed runs should additionally record provider/model, prompt and policy version, input/output/total tokens, estimated cost, tool calls, confidence, and approval identity.

Do not store raw secrets, full customer documents, or unnecessary model transcripts in the audit record.

## Review checklist

- Requirement and criteria coverage is 100% or an exception is documented.
- Core/application boundaries remain clear.
- Test data is isolated, parallel-safe, and cleaned up.
- Locators prefer role, label, and stable test IDs.
- Retries and healing cannot turn failure into an unreviewed pass.
- Reports include enough evidence to distinguish defect categories.
- AI-generated material has model/prompt provenance and a human reviewer.
- CI retains useful evidence for a bounded period and exposes failure.
