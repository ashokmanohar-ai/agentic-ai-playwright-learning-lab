import type { Agent, AgentContext, AgentHandoff, RequirementAnalysis } from './contracts.js';

function valueAfter(text: string, label: string, fallback: string): string {
  const match = text.match(new RegExp(`^${label}:\\s*(.+)$`, 'im'));
  return match?.[1]?.trim() ?? fallback;
}

export class RequirementAnalyst implements Agent<string, RequirementAnalysis> {
  readonly name = 'requirement-analyst' as const;

  async run(input: string, _context: AgentContext): Promise<AgentHandoff<RequirementAnalysis>> {
    const criteria = [...input.matchAll(/^\s*-\s*(AC-\d+)\s*:\s*(.+)$/gim)].map(match => ({
      id: match[1]?.toUpperCase() ?? 'AC-UNKNOWN',
      text: match[2]?.trim() ?? '',
    }));
    const output: RequirementAnalysis = {
      requirementId: valueAfter(input, 'ID', 'REQ-UNKNOWN'),
      title: valueAfter(input, 'Title', 'Untitled requirement'),
      persona: valueAfter(input, 'As a', 'user'),
      objective: valueAfter(input, 'I want', 'complete the journey'),
      criteria,
      risks: /payment|delete|production/i.test(input) ? ['Potential consequential action requires an approval boundary.'] : [],
      assumptions: criteria.length === 0 ? ['Acceptance criteria require human clarification.'] : [],
    };
    return {
      from: this.name,
      to: 'security-reviewer',
      status: criteria.length > 0 ? 'completed' : 'review_required',
      summary: `Extracted ${criteria.length} acceptance criteria.`,
      output,
      evidence: ['requirement source parsed locally'],
      confidence: criteria.length > 0 ? 0.92 : 0.45,
    };
  }
}
