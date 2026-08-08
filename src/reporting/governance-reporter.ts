import { mkdir, writeFile } from 'node:fs/promises';
import type { FullResult, Reporter, Suite, TestCase, TestResult } from '@playwright/test/reporter';
import { classifyFailure } from '../core/failure-classifier.js';

interface TestEvidence {
  title: string;
  status: string;
  durationMs: number;
  category?: string;
  attachments: string[];
}

export default class GovernanceReporter implements Reporter {
  private evidence: TestEvidence[] = [];

  onBegin(_config: unknown, suite: Suite): void {
    console.log(`Governance reporter: ${suite.allTests().length} tests discovered`);
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    const error = result.error?.message ?? '';
    const classification = error ? classifyFailure(error) : undefined;
    this.evidence.push({
      title: test.titlePath().join(' > '),
      status: result.status,
      durationMs: result.duration,
      category: classification?.category,
      attachments: result.attachments.map(item => item.path ?? item.name),
    });
  }

  async onEnd(result: FullResult): Promise<void> {
    await mkdir('reports/governance', { recursive: true });
    await writeFile('reports/governance/summary.json', JSON.stringify({ status: result.status, tests: this.evidence }, null, 2));
  }
}
