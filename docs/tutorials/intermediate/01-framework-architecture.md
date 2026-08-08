# Intermediate 1: framework architecture

The framework separates what changes for the application from what should be reused across applications.

- Specs own intent and business assertions.
- Fixtures own test-scoped construction and cleanup.
- Page Objects expose domain actions.
- API clients expose typed transport operations.
- Core services own generic locator, audit, security, traceability, and failure behavior.
- Configuration externalizes environments, policies, locators, and thresholds.

## Page Object boundary

`LoginPage.signIn` performs a domain action. The test asserts navigation and the catalogue heading. Keeping the outcome visible in the spec prevents Page Objects from becoming opaque scripts that hide test intent.

## Fixture boundary

`test-fixtures.ts` creates a new Page Object or API client for each test and relies on Playwright's isolated page/request lifecycle.

## Exercise

Add a `CartPage` that exposes `expectItem` only if the assertion is a stable component invariant. Keep the end-to-end order confirmation in the test. Explain your choice in the pull request.
