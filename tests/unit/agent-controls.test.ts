import { describe, expect, it } from 'vitest';
import { Executor } from '../../src/agents/executor.js';
import { Healer } from '../../src/agents/healer.js';
import { LocatorAnalyst } from '../../src/agents/locator-analyst.js';
import type { AgentContext } from '../../src/agents/contracts.js';

function context(approvedActions: string[] = []): AgentContext {
  return {
    runId: 'control-test', requirementPath: 'inline', requirementText: '', environment: 'local', approvedActions: new Set(approvedActions),
    budget: { maxTransitions: 5, maxToolCalls: 2, inputTokens: 0, outputTokens: 0, costUsd: 0 }, transitions: 0, toolCalls: 0,
    tokenUsage: { input: 0, output: 0, total: 0, estimatedCostUsd: 0 },
  };
}

describe('agent control boundaries', () => {
  it('blocks execution without a separate approval', async () => {
    const result = await new Executor().run({ suite: 'e2e', dryRun: true }, context());
    expect(result.status).toBe('blocked');
    expect(result.output.executed).toBe(false);
  });

  it('accepts only an approved fixed command in dry-run mode', async () => {
    const result = await new Executor().run({ suite: 'api', dryRun: true }, context(['test-execution']));
    expect(result.status).toBe('review_required');
    expect(result.output.command).toEqual(['npm', 'run', 'test:api']);
  });

  it('proposes a semantic locator without writing it', async () => {
    const result = await new LocatorAnalyst().run({ intent: 'sign in', elements: [
      { tag: 'button', role: 'button', accessibleName: 'Sign in', testId: 'submit-login' },
    ] }, context());
    expect(result.output.proposed).toEqual({ strategy: 'role', role: 'button', name: 'Sign in' });
    expect(result.output.approvalRequired).toBe(true);
  });

  it('preserves locator identity in a healing proposal', async () => {
    const result = await new Healer().run({ locatorKey: 'cart.checkout', expectedName: 'Checkout', candidates: [
      { selector: "locator('#checkout')", accessibleName: 'Checkout', stableAttribute: true },
    ] }, context());
    expect(result.output.locatorKey).toBe('cart.checkout');
    expect(result.output.automaticWrite).toBe(false);
  });
});
