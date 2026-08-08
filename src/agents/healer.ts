import { rankCandidates, type LocatorCandidate } from '../core/locator-manager.js';
import type { Agent, AgentContext, AgentHandoff } from './contracts.js';

export interface HealingInput {
  locatorKey: string;
  expectedName: string;
  candidates: Array<{ selector: string; accessibleName: string; stableAttribute: boolean }>;
}

export interface HealingProposal {
  locatorKey: string;
  candidates: LocatorCandidate[];
  automaticWrite: false;
  approvalRequired: true;
}

export class Healer implements Agent<HealingInput, HealingProposal> {
  readonly name = 'healer' as const;

  async run(input: HealingInput, _context: AgentContext): Promise<AgentHandoff<HealingProposal>> {
    const candidates = rankCandidates(input.expectedName, input.candidates, 3);
    const output: HealingProposal = { locatorKey: input.locatorKey, candidates, automaticWrite: false, approvalRequired: true };
    return {
      from: this.name,
      to: 'reviewer',
      status: 'review_required',
      summary: `Proposed ${candidates.length} bounded locator candidates; no source was changed.`,
      output,
      evidence: candidates.flatMap(candidate => candidate.reasons),
      confidence: candidates[0]?.score ?? 0,
    };
  }
}
