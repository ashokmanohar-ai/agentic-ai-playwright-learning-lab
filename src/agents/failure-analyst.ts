import { classifyFailure, type FailureClassification } from '../core/failure-classifier.js';
import type { Agent, AgentContext, AgentHandoff } from './contracts.js';

export interface FailureInput { title: string; error: string; attachments?: string[] }

export class FailureAnalyst implements Agent<FailureInput, FailureClassification> {
  readonly name = 'failure-analyst' as const;

  async run(input: FailureInput, _context: AgentContext): Promise<AgentHandoff<FailureClassification>> {
    const output = classifyFailure(input.error);
    return {
      from: this.name,
      to: output.category === 'automation_defect' ? 'healer' : 'reviewer',
      status: output.confidence >= 0.65 ? 'completed' : 'review_required',
      summary: `${input.title} classified as ${output.category}.`,
      output,
      evidence: input.attachments ?? [],
      confidence: output.confidence,
    };
  }
}
