# Security policy

## Reporting a vulnerability

Do not open a public issue for a suspected vulnerability or leaked credential. Use GitHub's private vulnerability reporting for this repository when available, or contact the repository owner through a private channel.

## Supported scope

The default local learning application contains no real user data and no external payment or notification integration. AI runtime is disabled by default.

## Controls

- Secrets are supplied only through environment variables or CI secret stores.
- Logs and audit events redact common tokens, keys, passwords, and email addresses.
- Agent output is restricted to `generated/`.
- The local environment is the only allowlisted execution target.
- Prompt-injection patterns are screened before requirement content is used.
- Execution, generation, and locator writes have separate approval boundaries.
- Evidence retention should be minimized when real systems are introduced.

These controls are learning examples, not a substitute for a threat model, secure SDLC review, provider assessment, data-classification policy, and penetration testing in an enterprise deployment.
