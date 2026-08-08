import { describe, expect, it } from 'vitest';
import { rankCandidates, similarity } from '../../src/core/locator-manager.js';

describe('bounded locator healing', () => {
  it('uses explainable token similarity', () => {
    expect(similarity('Complete checkout', 'Checkout complete')).toBe(1);
    expect(similarity('Checkout', 'Delete account')).toBe(0);
  });

  it('returns at most three stable, relevant candidates', () => {
    const candidates = rankCandidates('Sign in', [
      { selector: "getByRole('button', {name:'Sign in'})", accessibleName: 'Sign in', stableAttribute: true },
      { selector: "getByText('Sign in now')", accessibleName: 'Sign in now', stableAttribute: false },
      { selector: '#submit', accessibleName: 'Continue', stableAttribute: true },
      { selector: '.button', accessibleName: 'Cancel', stableAttribute: false },
    ]);
    expect(candidates.length).toBeLessThanOrEqual(3);
    expect(candidates[0]?.selector).toContain('getByRole');
    expect(candidates.every(candidate => candidate.score >= 0.55)).toBe(true);
  });
});
