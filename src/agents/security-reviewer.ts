import { scanPromptInjection } from '../core/prompt-security.js';
import type { Agent, AgentContext, AgentHandoff, RequirementAnalysis } from './contracts.js';

export interface SecurityReview { approved: boolean; findings: string[] }

export class SecurityReviewer implements Agent<RequirementAnalysis, SecurityReview> {
  readonly name = 'security-reviewer' as const;

  async run(input: RequirementAnalysis, context: AgentContext): Promise<AgentHandoff<SecurityReview>> {
    const scan = scanPromptInjection(context.requirementText);
    const findings = [...scan.findings];
    if (context.environment !== 'local') findings.push(`Environment '${context.environment}' is not allowlisted for this lab.`);
    const approved = findings.length === 0;
    return {
      from: this.name,
      to: approved ? 'test-designer' : 'orchestrator',
      status: approved ? 'completed' : 'blocked',
      summary: approved ? `Security review approved ${input.requirementId}.` : 'Security review blocked the workflow.',
      output: { approved, findings },
      evidence: ['prompt-injection scan', 'environment allowlist check'],
      confidence: 0.95,
    };
  }
}
