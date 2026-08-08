export type FailureCategory =
  | 'application_defect'
  | 'automation_defect'
  | 'environment_failure'
  | 'data_failure'
  | 'ai_uncertainty'
  | 'unknown';

export interface FailureClassification {
  category: FailureCategory;
  confidence: number;
  evidence: string[];
  recommendation: string;
}

const rules: Array<{ category: FailureCategory; patterns: RegExp[]; recommendation: string }> = [
  { category: 'environment_failure', patterns: [/ECONNREFUSED/i, /DNS/i, /browser.*closed/i], recommendation: 'Validate service and browser availability before rerunning.' },
  { category: 'data_failure', patterns: [/missing test data/i, /duplicate/i, /invalid fixture/i], recommendation: 'Repair or isolate the test fixture; do not heal automation.' },
  { category: 'automation_defect', patterns: [/strict mode violation/i, /locator/i, /expect.*timeout/i], recommendation: 'Inspect locator and wait design; create a reviewed fix proposal.' },
  { category: 'application_defect', patterns: [/unexpected status/i, /business assertion/i, /server error/i], recommendation: 'Capture product evidence and raise a defect if reproducible.' },
  { category: 'ai_uncertainty', patterns: [/low confidence/i, /budget exceeded/i, /approval missing/i], recommendation: 'Stop automation and request human review.' },
];

export function classifyFailure(message: string): FailureClassification {
  for (const rule of rules) {
    const evidence = rule.patterns.filter(pattern => pattern.test(message)).map(pattern => pattern.source);
    if (evidence.length > 0) {
      return { category: rule.category, confidence: Math.min(0.65 + evidence.length * 0.15, 0.95), evidence, recommendation: rule.recommendation };
    }
  }
  return { category: 'unknown', confidence: 0.3, evidence: [], recommendation: 'Collect trace, screenshot, logs, and request triage.' };
}
