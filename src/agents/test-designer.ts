import type { Agent, AgentContext, AgentHandoff, RequirementAnalysis, TestPlan, TestScenario } from './contracts.js';

export class TestDesigner implements Agent<RequirementAnalysis, TestPlan> {
  readonly name = 'test-designer' as const;

  async run(input: RequirementAnalysis, _context: AgentContext): Promise<AgentHandoff<TestPlan>> {
    const allIds = input.criteria.map(criterion => criterion.id);
    const scenarios: TestScenario[] = input.criteria.flatMap((criterion, index) => {
      const base: TestScenario = {
        id: `${input.requirementId}-S${index + 1}`,
        title: `Verify ${criterion.text}`,
        type: 'positive',
        criterionIds: [criterion.id],
        preconditions: ['Local learning application is healthy'],
        steps: [`Arrange data for ${criterion.id}`, `Perform: ${criterion.text}`, 'Capture evidence'],
        expected: criterion.text,
        tags: ['@generated-plan', `@${criterion.id.toLowerCase()}`],
      };
      const negative: TestScenario = {
        ...base,
        id: `${input.requirementId}-S${index + 1}-NEG`,
        title: `Reject invalid input for ${criterion.id}`,
        type: 'negative',
        steps: ['Arrange an invalid or missing input', `Attempt: ${criterion.text}`, 'Capture validation evidence'],
        expected: 'The system rejects invalid input without an unsafe side effect.',
        tags: [...base.tags, '@negative'],
      };
      return index === 0 ? [base, negative] : [base];
    });
    const covered = new Set(scenarios.flatMap(scenario => scenario.criterionIds));
    const coverage = allIds.length === 0 ? 0 : allIds.filter(id => covered.has(id)).length / allIds.length;
    const output: TestPlan = { requirementId: input.requirementId, scenarios, coverage, reviewStatus: coverage === 1 ? 'approved' : 'changes_required' };
    return {
      from: this.name,
      to: 'reviewer',
      status: coverage === 1 ? 'completed' : 'review_required',
      summary: `Designed ${scenarios.length} scenarios with ${(coverage * 100).toFixed(0)}% criterion coverage.`,
      output,
      evidence: ['scenario-to-criterion links'],
      confidence: coverage === 1 ? 0.9 : 0.55,
    };
  }
}
