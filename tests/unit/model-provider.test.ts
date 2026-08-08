import { describe, expect, it } from 'vitest';
import { BudgetedModelProvider, type ModelProvider } from '../../src/agents/model-provider.js';

const fake: ModelProvider = {
  async complete() {
    return { content: 'ok', model: 'fake', usage: { input: 10, output: 5, total: 15, estimatedCostUsd: 0.0015 } };
  },
};

describe('BudgetedModelProvider', () => {
  it('records actual usage from the provider', async () => {
    const provider = new BudgetedModelProvider(fake, { inputTokens: 100, outputTokens: 100, costUsd: 1 }, { inputPerMillionUsd: 1, outputPerMillionUsd: 1 });
    await provider.complete({ system: 'system', user: 'user', maxOutputTokens: 10 });
    expect(provider.currentUsage()).toEqual({ input: 10, output: 5, total: 15, estimatedCostUsd: 0.0015 });
  });

  it('blocks a request before a configured token budget can be exceeded', async () => {
    const provider = new BudgetedModelProvider(fake, { inputTokens: 5, outputTokens: 5, costUsd: 1 }, { inputPerMillionUsd: 1, outputPerMillionUsd: 1 });
    await expect(provider.complete({ system: 'a long system prompt', user: 'and user text', maxOutputTokens: 10 })).rejects.toThrow(/budget/);
  });
});
