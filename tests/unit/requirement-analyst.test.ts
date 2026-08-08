import { describe, expect, it } from 'vitest';
import { RequirementAnalyst } from '../../src/agents/requirement-analyst.js';
import type { AgentContext } from '../../src/agents/contracts.js';

const context: AgentContext = {
  runId: 'unit-run', requirementPath: 'inline', requirementText: '', environment: 'local', approvedActions: new Set(),
  budget: { maxTransitions: 10, maxToolCalls: 5, inputTokens: 1000, outputTokens: 500, costUsd: 0 },
  transitions: 0, toolCalls: 0, tokenUsage: { input: 0, output: 0, total: 0, estimatedCostUsd: 0 },
};

describe('RequirementAnalyst', () => {
  it('creates traceable acceptance criteria', async () => {
    const result = await new RequirementAnalyst().run('ID: DEMO-1\nTitle: Demo\n- AC-1: A visible outcome.\n- AC-2: Another outcome.', context);
    expect(result.output.requirementId).toBe('DEMO-1');
    expect(result.output.criteria.map(item => item.id)).toEqual(['AC-1', 'AC-2']);
    expect(result.status).toBe('completed');
  });
});
