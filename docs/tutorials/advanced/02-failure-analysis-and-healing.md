# Advanced 2: failure analysis and bounded healing

Run `npm run failure:analyze`. The input resembles a Playwright locator failure with trace and screenshot paths.

The failure analyst applies a transparent taxonomy. Only likely automation defects reach the healer. Candidate ranking combines token similarity of the intended accessible name with a small bonus for a stable attribute. Candidates below the threshold are removed and at most three survive.

## Review questions

- Does the trace show that the intended control still exists?
- Did the product behavior change, or only the accessible name?
- Could a candidate point to a different action with a similar label?
- Does the proposed locator remain unique under strict mode?
- Does the original test plus a negative case pass after a reviewed change?
- Is rollback as simple as restoring the versioned locator?

## Exercise

Add two adversarial candidates with similar names but unsafe meanings. Design a feature that reduces their score without overfitting to the sample. Add unit tests before changing the ranker.
