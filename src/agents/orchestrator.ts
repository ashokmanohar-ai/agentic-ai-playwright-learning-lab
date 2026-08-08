import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { AuditLogger } from '../core/audit-logger.js';
import { AutomationEngineer } from './automation-engineer.js';
import { RequirementAnalyst } from './requirement-analyst.js';
import { Reviewer } from './reviewer.js';
import { SecurityReviewer } from './security-reviewer.js';
import { TestDesigner } from './test-designer.js';
import type { AgentContext, AgentHandoff, RequirementAnalysis, TestPlan } from './contracts.js';

export interface WorkflowResult {
  runId: string;
  status: 'approval_required' | 'completed' | 'blocked';
  handoffs: Array<AgentHandoff<unknown>>;
  planPath?: string;
  candidatePath?: string;
}

function enforceOutputRoot(root: string, candidate: string): string {
  const resolvedRoot = resolve(root);
  const resolvedCandidate = resolve(candidate);
  if (resolvedCandidate !== resolvedRoot && !resolvedCandidate.startsWith(`${resolvedRoot}${sep}`)) throw new Error('Generated path escapes the approved output root.');
  return resolvedCandidate;
}

export class Orchestrator {
  private readonly analyst = new RequirementAnalyst();
  private readonly security = new SecurityReviewer();
  private readonly designer = new TestDesigner();
  private readonly reviewer = new Reviewer();
  private readonly engineer = new AutomationEngineer();

  constructor(private readonly outputRoot = 'generated', private readonly audit = new AuditLogger('reports/governance/agent-audit.jsonl')) {}

  async run(context: AgentContext): Promise<WorkflowResult> {
    const handoffs: Array<AgentHandoff<unknown>> = [];
    const transition = async <T>(promise: Promise<AgentHandoff<T>>): Promise<AgentHandoff<T>> => {
      context.transitions += 1;
      if (context.transitions > context.budget.maxTransitions) throw new Error('Agent transition budget exceeded.');
      const handoff = await promise;
      handoffs.push(handoff as AgentHandoff<unknown>);
      return handoff;
    };

    const analysis = await transition(this.analyst.run(context.requirementText, context));
    if (analysis.status === 'review_required') return this.finish(context, 'blocked', handoffs, 'Requirement clarification is required.');
    const security = await transition(this.security.run(analysis.output, context));
    if (!security.output.approved) return this.finish(context, 'blocked', handoffs, security.summary);
    const design = await transition(this.designer.run(analysis.output, context));
    const review = await transition(this.reviewer.run(design.output, context));
    if (!review.output.approved) return this.finish(context, 'blocked', handoffs, review.summary);

    if (!context.approvedActions.has('framework-generation')) {
      await this.audit.record({ runId: context.runId, actor: 'orchestrator', action: 'framework-generation', decision: 'review', reason: 'Explicit approval is required.' });
      return { runId: context.runId, status: 'approval_required', handoffs };
    }

    const planPath = enforceOutputRoot(this.outputRoot, join(this.outputRoot, 'plans', `${context.runId}.json`));
    await mkdir(resolve(this.outputRoot, 'plans'), { recursive: true });
    await writeFile(planPath, JSON.stringify({ analysis: analysis.output as RequirementAnalysis, plan: design.output as TestPlan, review: review.output }, null, 2));
    const candidate = await transition(this.engineer.run(design.output, context));
    const candidatePath = enforceOutputRoot(this.outputRoot, candidate.output.path);
    await mkdir(resolve(this.outputRoot, 'specs'), { recursive: true });
    await writeFile(candidatePath, candidate.output.source, 'utf8');
    await this.audit.record({ runId: context.runId, actor: 'orchestrator', action: 'framework-generation', decision: 'allow', reason: 'CLI approval flag supplied.', metadata: { planPath, candidatePath } });
    return { runId: context.runId, status: 'completed', handoffs, planPath, candidatePath };
  }

  private async finish(context: AgentContext, status: 'blocked', handoffs: Array<AgentHandoff<unknown>>, reason: string): Promise<WorkflowResult> {
    await this.audit.record({ runId: context.runId, actor: 'orchestrator', action: 'workflow', decision: 'deny', reason });
    return { runId: context.runId, status, handoffs };
  }
}
