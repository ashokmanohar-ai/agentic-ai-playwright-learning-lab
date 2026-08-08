import { spawn } from 'node:child_process';
import type { Agent, AgentContext, AgentHandoff } from './contracts.js';

export type ApprovedSuite = 'ui' | 'api' | 'e2e';
export interface ExecutionRequest { suite: ApprovedSuite; dryRun?: boolean }
export interface ExecutionResult { command: string[]; exitCode?: number; executed: boolean }

export class Executor implements Agent<ExecutionRequest, ExecutionResult> {
  readonly name = 'executor' as const;

  async run(input: ExecutionRequest, context: AgentContext): Promise<AgentHandoff<ExecutionResult>> {
    const command = ['npm', 'run', `test:${input.suite}`];
    const approved = context.environment === 'local' && context.approvedActions.has('test-execution');
    if (!approved) {
      return {
        from: this.name, to: 'orchestrator', status: 'blocked', summary: 'Local test execution requires explicit approval.',
        output: { command, executed: false }, evidence: ['environment and approval gate'], confidence: 1,
      };
    }
    if (input.dryRun) {
      return {
        from: this.name, to: 'orchestrator', status: 'review_required', summary: 'Approved command is ready; dry run did not execute it.',
        output: { command, executed: false }, evidence: ['fixed suite allowlist'], confidence: 1,
      };
    }
    const executable = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    const exitCode = await new Promise<number>((resolve, reject) => {
      const child = spawn(executable, command.slice(1), { stdio: 'inherit', shell: false });
      child.once('error', reject);
      child.once('close', code => resolve(code ?? 1));
    });
    return {
      from: this.name,
      to: exitCode === 0 ? 'reviewer' : 'failure-analyst',
      status: exitCode === 0 ? 'completed' : 'review_required',
      summary: `Approved ${input.suite} suite exited with code ${exitCode}.`,
      output: { command, exitCode, executed: true },
      evidence: ['Playwright and governance report paths'],
      confidence: 1,
    };
  }
}
