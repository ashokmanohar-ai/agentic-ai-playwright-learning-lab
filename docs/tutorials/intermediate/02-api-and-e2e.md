# Intermediate 2: API and end-to-end tests

Run:

```bash
npm run test:api
npm run test:e2e
```

The API test creates unique data and deletes it in `finally`, so a failed assertion does not leave the store polluted. The E2E test uses UI actions and validates that the server-created order ID reaches the confirmation page.

## API design rules

- Assert status and response shape.
- Make negative responses explicit rather than treating them as transport failures.
- Use unique data per worker.
- Clean up only data created by the current test.
- Redact authorization and personal data from request/response logs.
- Validate contracts when an OpenAPI source is part of the requirements.

## Exercise

Add a boundary test for `quantity: 0` on `/api/orders`. Then add an API client method and an E2E assertion without duplicating endpoint strings throughout the tests.
