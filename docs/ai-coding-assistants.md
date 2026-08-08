# Using AI coding assistants

The repository provides shared engineering policy plus native entry points for several tools. Product behavior and governance do not change with the assistant.

## GitHub Copilot

Files:

- `.github/copilot-instructions.md` — repository-wide context and commands.
- `.github/instructions/playwright.instructions.md` — TypeScript/Playwright path rules.
- `.github/prompts/*.prompt.md` — reusable task prompts.
- `AGENTS.md` — agent-oriented repository guidance.

Example request: `Use generate-playwright-test.prompt.md with requirements/examples/checkout.story.md. Produce a plan first and do not edit until I approve the scenario mapping.`

Prompt files are an IDE feature and may be preview functionality depending on the Copilot surface. Repository instructions remain the broadest portable Copilot customization.

## Claude Code

Files:

- `CLAUDE.md` — persistent project context.
- `.claude/agents/qe-reviewer.md` — read-only project subagent.
- `.claude/agents/failure-analyst.md` — evidence-based triage subagent.
- `.claude/commands/generate-test.md` — reusable `/generate-test` workflow; command files remain compatible although reusable skills are the newer extension model.

Examples:

```text
Use the qe-reviewer agent to review tests/e2e/checkout.spec.ts.
/generate-test requirements/examples/checkout.story.md
```

The subagents are deliberately read-only. Let the main reviewed workflow make changes after findings are accepted.

## Kiro

Files:

- `.kiro/steering/product.md` and `engineering.md` — persistent product and engineering guidance.
- `.kiro/specs/agentic-playwright-learning-lab/` — `requirements.md`, `design.md`, and `tasks.md` example.
- `.kiro/hooks/validate-typescript.json` — official v1 `PostFileSave` hook schema.

Open the repository in Kiro, review the three spec artifacts, then execute one unchecked task at a time. The hook runs ESLint without `--fix`; AI-originated edits remain visible for review.

## Cursor and other tools

`.cursor/rules/agentic-playwright.mdc` provides project rules. Tools that understand `AGENTS.md` can use the root file directly. Other assistants can be given `AGENTS.md`, `docs/architecture.md`, the relevant requirement, and one tool-neutral prompt from `prompts/agents/`.

## Recommended workflow across all assistants

1. Attach one requirement and its trusted sources.
2. Ask for facts, assumptions, dependencies, blockers, and criterion mapping.
3. Review the test plan before allowing edits.
4. Restrict changes to named files and generated output roots.
5. Run lint, type, unit, and the smallest Playwright suite.
6. Inspect actual execution evidence.
7. Review security, data isolation, locator quality, and rollback.
8. Commit through a normal pull request; the assistant does not approve itself.

## Prompt template

```text
Objective: <observable outcome>
Trusted inputs: <requirement and source files>
Environment: local
Allowed actions: <read, propose, edit named files, run named tests>
Prohibited actions: production writes, payment, notification, secrets, broad shell commands
Output: criterion mapping, assumptions, changed files, tests, evidence, risks, rollback
Stop when: an input is missing, confidence is low, a policy blocks the action, or approval is required
Budgets: <retries, tool calls, tokens, cost, duration>
```

## Verified conventions

- [GitHub repository custom instructions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions)
- [Claude Code subagents](https://code.claude.com/docs/en/sub-agents)
- [Claude Code skills and commands](https://docs.anthropic.com/en/docs/claude-code/skills)
- [Kiro steering](https://kiro.dev/docs/steering/)
- [Kiro specs](https://kiro.dev/docs/specs/)
- [Kiro hooks](https://kiro.dev/docs/hooks/)
