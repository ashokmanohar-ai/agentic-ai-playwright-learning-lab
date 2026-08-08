# Beginner 1: your first UI test

## Goal

Run a browser test, understand its lifecycle, and use a resilient locator.

## Steps

1. Install dependencies and Chromium.
2. Run `npm run test:ui`.
3. Open `tests/ui/login.spec.ts`.
4. Follow `loginPage.goto()` into `src/pages/login-page.ts`.
5. Follow `login.email` into `config/locators.json`.

Playwright starts the local app, creates an isolated browser context, performs each action with automatic actionability checks, evaluates web-first assertions, and closes the context.

## Locator priority

Prefer locators that reflect how a user or accessibility tree identifies an element:

```ts
page.getByRole('button', { name: 'Sign in' });
page.getByLabel('Email');
page.getByTestId('add-backpack');
```

Avoid XPath, generated CSS classes, positional selectors, and broad text matching unless there is no stable semantic alternative.

## Exercise

Add a test that verifies the Password field has type `password`. Use `getByLabel` and `toHaveAttribute`. Run only the new test with `npx playwright test -g "Password"`.

## Evidence

Temporarily make the assertion fail, run the test, and inspect `test-results/` plus `reports/playwright-html/`. Restore the valid assertion afterward.
