# CI/CD guide

## Pull-request pipeline

`.github/workflows/ci.yml` runs static validation and Chromium tests on Ubuntu. Reports and `test-results/` are uploaded with `if: always()` so failed runs retain evidence.

Quality gates:

1. Dependency installation from the lock file.
2. ESLint and TypeScript strict checks.
3. Unit tests for agent decisions and locator scoring.
4. Notebook and generated-artifact validation.
5. Browser installation using the pinned Playwright package.
6. UI, API, and E2E tests against the local training server.
7. Report and trace upload.

## Nightly pipeline

The scheduled workflow demonstrates recurring regression and manual dispatch. It uses only the local application and has no repository secrets.

## Enterprise adaptation

- Use protected environments and required reviewers for non-local execution.
- Map Playwright projects/tags to environment and persona.
- Store secrets in the CI platform, not workflow YAML.
- Add allowlisted egress and short-lived identities.
- Pin artifact retention to data classification.
- Quarantine flakes transparently with owner and expiry; never change failures to passes.
- Require security, traceability, and AI-quality checks before merging generated automation.
- Add rollback by reverting the reviewed change and preserving the last known locator/prompt versions.
