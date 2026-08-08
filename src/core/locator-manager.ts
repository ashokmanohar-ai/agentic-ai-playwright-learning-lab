import type { Locator, Page } from '@playwright/test';

export type LocatorDefinition =
  | { strategy: 'label'; value: string }
  | { strategy: 'testId'; value: string }
  | { strategy: 'role'; role: 'button' | 'link' | 'heading' | 'textbox'; name: string };

export interface LocatorCandidate {
  selector: string;
  score: number;
  reasons: string[];
}

export function similarity(left: string, right: string): number {
  const a = new Set(left.toLowerCase().split(/\W+/).filter(Boolean));
  const b = new Set(right.toLowerCase().split(/\W+/).filter(Boolean));
  if (a.size === 0 && b.size === 0) return 1;
  const intersection = [...a].filter(token => b.has(token)).length;
  const union = new Set([...a, ...b]).size;
  return union === 0 ? 0 : intersection / union;
}

export function rankCandidates(expectedName: string, candidates: Array<{ selector: string; accessibleName: string; stableAttribute: boolean }>, limit = 3): LocatorCandidate[] {
  return candidates
    .map(candidate => {
      const nameScore = similarity(expectedName, candidate.accessibleName);
      const stability = candidate.stableAttribute ? 0.15 : 0;
      return {
        selector: candidate.selector,
        score: Math.min(nameScore * 0.85 + stability, 1),
        reasons: [`accessible-name=${nameScore.toFixed(2)}`, `stable-attribute=${candidate.stableAttribute}`],
      };
    })
    .filter(candidate => candidate.score >= 0.55)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export class LocatorManager {
  constructor(private readonly page: Page, private readonly definitions: Record<string, LocatorDefinition>) {}

  get(key: string): Locator {
    const definition = this.definitions[key];
    if (!definition) throw new Error(`Unknown locator key: ${key}`);
    if (definition.strategy === 'label') return this.page.getByLabel(definition.value);
    if (definition.strategy === 'testId') return this.page.getByTestId(definition.value);
    return this.page.getByRole(definition.role, { name: definition.name });
  }
}
