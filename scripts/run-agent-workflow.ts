import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { Orchestrator } from '../src/agents/orchestrator.js';
import type { AgentContext } from '../src/agents/contracts.js';

const args = process.argv.slice(2);
const requirementPath = args.find(arg => !arg.startsWith('--'));
if (!requirementPath) throw new Error('Usage: npm run agent:plan -- <requirement.md> [--approve-generation]');

const absoluteRequirementPath = resolve(requirementPath);
const requirementText = await readFile(absoluteRequirementPath, 'utf8');
const runId = `${basename(requirementPath, '.md').replace(/[^a-z0-9-]/gi, '-').toLowerCase()}-${randomUUID().slice(0, 8)}`;
const context: AgentContext = {
  runId,
  requirementPath: absoluteRequirementPath,
  requirementText,
  environment: 'local',
  approvedActions: new Set(args.includes('--approve-generation') ? ['framework-generation'] : []),
  budget: { maxTransitions: 20, maxToolCalls: 12, inputTokens: 4000, outputTokens: 1500, costUsd: 0.25 },
  transitions: 0,
  toolCalls: 0,
  tokenUsage: { input: 0, output: 0, total: 0, estimatedCostUsd: 0 },
};

const result = await new Orchestrator().run(context);
await mkdir('generated/agent-runs', { recursive: true });
await writeFile(`generated/agent-runs/${runId}.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify({ runId, status: result.status, handoffs: result.handoffs.map(item => `${item.from}->${item.to}:${item.status}`), planPath: result.planPath, candidatePath: result.candidatePath }, null, 2));
if (result.status === 'approval_required') console.log('Review the handoffs, then rerun with --approve-generation to cross the explicit gate.');
if (result.status === 'blocked') process.exitCode = 2;
