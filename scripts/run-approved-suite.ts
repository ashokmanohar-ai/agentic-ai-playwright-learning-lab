import { randomUUID } from 'node:crypto';
import type { AgentContext } from '../src/agents/contracts.js';
import { Executor, type ApprovedSuite } from '../src/agents/executor.js';

const args = process.argv.slice(2);
const suiteValue = args.find(arg => arg.startsWith('--suite='))?.split('=')[1] ?? 'e2e';
if (!['ui', 'api', 'e2e'].includes(suiteValue)) throw new Error('Suite must be ui, api, or e2e.');
const context: AgentContext = {
  runId: randomUUID(), requirementPath: 'approved-cli-selection', requirementText: '', environment: 'local',
  approvedActions: new Set(args.includes('--approve-execution') ? ['test-execution'] : []),
  budget: { maxTransitions: 3, maxToolCalls: 1, inputTokens: 0, outputTokens: 0, costUsd: 0 }, transitions: 0, toolCalls: 0,
  tokenUsage: { input: 0, output: 0, total: 0, estimatedCostUsd: 0 },
};
const result = await new Executor().run({ suite: suiteValue as ApprovedSuite, dryRun: !args.includes('--execute') }, context);
console.log(JSON.stringify(result, null, 2));
if (result.status === 'blocked') console.log('Review the command and rerun with --approve-execution. Add --execute only when the local suite should run.');
if (result.output.exitCode && result.output.exitCode !== 0) process.exitCode = result.output.exitCode;
