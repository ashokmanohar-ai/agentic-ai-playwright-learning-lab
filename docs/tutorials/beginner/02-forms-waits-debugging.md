# Beginner 2: forms, waits, and debugging

The login test demonstrates form filling, navigation, and error validation. Playwright actions wait for visibility, stability, event reception, and enabled state. Web-first assertions retry until their timeout.

Do not add `waitForTimeout`. Wait for a business-observable condition:

```ts
await expect(page).toHaveURL(/\/shop$/);
await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
```

## Debug modes

```bash
npm run test:headed
npm run test:debug
npx playwright test tests/ui/login.spec.ts --trace on
```

Use the Inspector to step through actions. Use Trace Viewer to inspect DOM snapshots, network calls, console, timings, and action logs after a failure.

## Exercise

Add HTML `required` validation coverage for an empty email. Choose whether to test the browser constraint directly or submit through the application API. Explain why your assertion proves the expected outcome.
