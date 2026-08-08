export interface TraceLink {
  requirementId: string;
  acceptanceCriterionId: string;
  scenarioId: string;
  testPath?: string;
  evidencePath?: string;
  status: 'planned' | 'generated' | 'passed' | 'failed' | 'blocked';
}

export function coverage(links: TraceLink[], criterionIds: string[]): number {
  if (criterionIds.length === 0) return 0;
  const covered = new Set(links.map(link => link.acceptanceCriterionId));
  return criterionIds.filter(id => covered.has(id)).length / criterionIds.length;
}
