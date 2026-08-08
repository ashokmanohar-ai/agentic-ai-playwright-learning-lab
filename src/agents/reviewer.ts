import type { Agent, AgentContext, AgentHandoff, TestPlan } from './contracts.js';

export interface ReviewResult { approved: boolean; findings: string[]; qualityScore: number }

export class Reviewer implements Agent<TestPlan, ReviewResult> {
  readonly name = 'reviewer' as const;

  async run(input: TestPlan, _context: AgentContext): Promise<AgentHandoff<ReviewResult>> {
    const findings: string[] = [];
    if (input.coverage < 1) findings.push('Acceptance-criterion coverage is below 100%.');
    if (!input.scenarios.some(scenario => scenario.type === 'negative')) findings.push('A relevant negative scenario is required.');
    if (input.scenarios.some(scenario => scenario.expected.trim().length < 10)) findings.push('Expected results must be observable and specific.');
    const qualityScore = Math.max(0, 1 - findings.length * 0.25);
    const approved = findings.length === 0;
    return {
      from: this.name,
      to: 'orchestrator',
      status: approved ? 'completed' : 'review_required',
      summary: approved ? 'Test plan passed the quality gate.' : `${findings.length} quality findings require changes.`,
      output: { approved, findings, qualityScore },
      evidence: ['coverage gate', 'negative-test gate', 'assertion-quality gate'],
      confidence: 0.94,
    };
  }
}
