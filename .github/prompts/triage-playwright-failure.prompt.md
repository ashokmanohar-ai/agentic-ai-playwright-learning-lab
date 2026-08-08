---
description: Classify a Playwright failure and recommend an evidence-backed next action.
---

Read `docs/governance.md`, `config/failure-taxonomy.yaml`, the failing spec, error, and available trace/screenshot/log paths.

Classify the failure as application, automation, environment, data, AI uncertainty, or unknown. Cite concrete evidence, state confidence, and identify missing evidence. Do not edit code while diagnosing.

If it is a likely locator automation defect, produce at most three explainable candidates and require human review. Do not change expected behavior, add a fixed wait, increase retries broadly, or claim that a proposed fix passed.
