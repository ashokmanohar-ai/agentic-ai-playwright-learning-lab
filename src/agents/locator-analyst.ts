import type { LocatorDefinition } from '../core/locator-manager.js';
import type { Agent, AgentContext, AgentHandoff } from './contracts.js';

export interface DomElement {
  tag: string;
  role?: 'button' | 'link' | 'heading' | 'textbox';
  accessibleName?: string;
  label?: string;
  testId?: string;
}

export interface LocatorAnalysisInput { intent: string; elements: DomElement[] }
export interface LocatorAnalysisOutput {
  proposed?: LocatorDefinition;
  alternatives: LocatorDefinition[];
  rationale: string[];
  approvalRequired: true;
}

export class LocatorAnalyst implements Agent<LocatorAnalysisInput, LocatorAnalysisOutput> {
  readonly name = 'locator-analyst' as const;

  async run(input: LocatorAnalysisInput, _context: AgentContext): Promise<AgentHandoff<LocatorAnalysisOutput>> {
    const intent = input.intent.toLowerCase();
    const matching = input.elements.filter(element =>
      [element.accessibleName, element.label, element.testId].some(value => value?.toLowerCase().includes(intent)),
    );
    const alternatives: LocatorDefinition[] = [];
    for (const element of matching) {
      if (element.role && element.accessibleName) alternatives.push({ strategy: 'role', role: element.role, name: element.accessibleName });
      if (element.label) alternatives.push({ strategy: 'label', value: element.label });
      if (element.testId) alternatives.push({ strategy: 'testId', value: element.testId });
    }
    const proposed = alternatives[0];
    const output: LocatorAnalysisOutput = {
      proposed,
      alternatives: alternatives.slice(0, 3),
      rationale: proposed ? ['user-facing semantic strategy', 'derived from supplied DOM facts'] : ['no unambiguous semantic match'],
      approvalRequired: true,
    };
    return {
      from: this.name,
      to: proposed ? 'automation-engineer' : 'orchestrator',
      status: proposed ? 'review_required' : 'blocked',
      summary: proposed ? `Proposed a ${proposed.strategy} locator for '${input.intent}'.` : `No safe locator found for '${input.intent}'.`,
      output,
      evidence: [`${matching.length} matching DOM element(s)`],
      confidence: proposed && matching.length === 1 ? 0.9 : proposed ? 0.65 : 0.2,
    };
  }
}
