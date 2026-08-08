# Troubleshooting

## Browser executable is missing

Run `npx playwright install chromium`. On Linux CI images, use `npx playwright install --with-deps chromium`.

## Port 4173 is already in use

Stop the process or set matching `PORT`, `BASE_URL`, and `API_BASE_URL` values. The Playwright web server reuses an existing healthy local server outside CI.

## A test times out

Inspect the trace before increasing a timeout. Confirm the locator describes an observable state, the app is healthy, and no fixed delay is hiding a race. Classify whether the cause is application, automation, environment, or data.

## Agent plan stops at `approval_required`

That is expected. Review the handoffs and quality result, then run `npm run agent:demo` to supply the learning-only generation approval.

## Agent workflow is blocked

Read `reports/governance/agent-audit.jsonl`. Missing criteria, prompt-injection findings, an unallowlisted environment, or a quality-gate failure must be resolved rather than bypassed.

## Colab notebook cannot access Playwright

The notebooks intentionally teach agent concepts without browser installation. Run executable Playwright examples locally or in GitHub Actions.

## Corporate proxy or TLS inspection

Use your organization's approved npm registry and certificate configuration. Do not disable TLS verification globally or commit proxy credentials.
