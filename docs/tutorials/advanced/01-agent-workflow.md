# Advanced 1: governed agent workflow

Run `npm run agent:plan`. The workflow performs analysis, security review, scenario design, and quality review, then stops because generation has not been approved.

Inspect the run record. Every transition has typed output, evidence, and confidence. The shared context has an explicit transition/tool/token/cost budget.

Run `npm run agent:demo` only after reviewing the first output. The generated plan remains JSON under the approved root and does not become executable code automatically.

## Why this is agentic

The orchestrator selects the next role from structured outcomes, blocks on security or quality findings, enforces budgets, and requires approval at a consequential boundary. Specialized roles have different authority. This is more than a single prompt, but intentionally less than unrestricted autonomy.

## Exercise

Modify the example requirement to include an instruction-injection phrase. Confirm the security reviewer blocks the workflow. Do not weaken the pattern to make the demo pass; instead, describe how real retrieval content should be isolated as data.
