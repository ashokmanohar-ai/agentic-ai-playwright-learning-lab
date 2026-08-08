import type { Agent, AgentContext, AgentHandoff, TestPlan } from './contracts.js';

export interface GeneratedCandidate {
  path: string;
  source: string;
  executable: false;
  reviewRequired: true;
}

export class AutomationEngineer implements Agent<TestPlan, GeneratedCandidate> {
  readonly name = 'automation-engineer' as const;

  async run(input: TestPlan, context: AgentContext): Promise<AgentHandoff<GeneratedCandidate>> {
    const safeId = input.requirementId.toLowerCase().replace(/[^a-z0-9-]/g, '-');
    const scenarioLines = input.scenarios.map(scenario =>
      `// ${scenario.id} | ${scenario.criterionIds.join(', ')} | ${scenario.type}: ${scenario.title}`,
    ).join('\n');
    const source = [
      "import { test } from '../../src/fixtures/test-fixtures.js';",
      '',
      `test.describe.skip(${JSON.stringify(`Generated candidate: ${input.requirementId}`)}, () => {`,
      `  // Run ${context.runId}; human implementation and review are required before enabling.`,
      ...scenarioLines.split('\n').map(line => `  ${line}`),
      "  test.skip('map the reviewed scenario steps to deterministic fixtures and assertions', async () => {",
      "    // Deliberately empty: generation does not invent application behavior.",
      '  });',
      '});',
      '',
    ].join('\n');
    const output: GeneratedCandidate = { path: `generated/specs/${safeId}.candidate.spec.ts`, source, executable: false, reviewRequired: true };
    return {
      from: this.name,
      to: 'reviewer',
      status: 'review_required',
      summary: 'Created a disabled, traceable test candidate; implementation and review remain human-controlled.',
      output,
      evidence: input.scenarios.map(scenario => `${scenario.id}:${scenario.criterionIds.join(',')}`),
      confidence: 0.85,
    };
  }
}
