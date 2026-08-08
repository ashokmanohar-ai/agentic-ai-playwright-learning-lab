import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import type { AgentContext } from '../src/agents/contracts.js';
import { FailureAnalyst, type FailureInput } from '../src/agents/failure-analyst.js';
import { Healer, type HealingInput } from '../src/agents/healer.js';

const path = process.argv[2];
if (!path) throw new Error('Usage: npm run failure:analyze -- <failure.json>');
const body = JSON.parse(await readFile(path, 'utf8')) as FailureInput & { locator?: HealingInput };
const context: AgentContext = {
  runId: randomUUID(), requirementPath: path, requirementText: '', environment: 'local', approvedActions: new Set(),
  budget: { maxTransitions: 4, maxToolCalls: 2, inputTokens: 0, outputTokens: 0, costUsd: 0 }, transitions: 0, toolCalls: 0,
  tokenUsage: { input: 0, output: 0, total: 0, estimatedCostUsd: 0 },
};
const classification = await new FailureAnalyst().run(body, context);
const healing = classification.output.category === 'automation_defect' && body.locator
  ? await new Healer().run(body.locator, context)
  : undefined;
console.log(JSON.stringify({ classification, healing }, null, 2));
