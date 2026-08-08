export type AgentName =
  | 'orchestrator'
  | 'requirement-analyst'
  | 'test-designer'
  | 'locator-analyst'
  | 'automation-engineer'
  | 'executor'
  | 'failure-analyst'
  | 'reviewer'
  | 'security-reviewer'
  | 'healer';

export interface Budget {
  maxTransitions: number;
  maxToolCalls: number;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
}

export interface TokenUsage {
  input: number;
  output: number;
  total: number;
  estimatedCostUsd: number;
}

export interface AgentContext {
  runId: string;
  requirementPath: string;
  requirementText: string;
  environment: string;
  approvedActions: Set<string>;
  budget: Budget;
  transitions: number;
  toolCalls: number;
  tokenUsage: TokenUsage;
}

export interface AgentHandoff<T> {
  from: AgentName;
  to: AgentName;
  status: 'completed' | 'blocked' | 'review_required';
  summary: string;
  output: T;
  evidence: string[];
  confidence: number;
}

export interface AcceptanceCriterion { id: string; text: string }

export interface RequirementAnalysis {
  requirementId: string;
  title: string;
  persona: string;
  objective: string;
  criteria: AcceptanceCriterion[];
  risks: string[];
  assumptions: string[];
}

export interface TestScenario {
  id: string;
  title: string;
  type: 'positive' | 'negative' | 'boundary' | 'api' | 'e2e';
  criterionIds: string[];
  preconditions: string[];
  steps: string[];
  expected: string;
  tags: string[];
}

export interface TestPlan {
  requirementId: string;
  scenarios: TestScenario[];
  coverage: number;
  reviewStatus: 'approved' | 'changes_required';
}

export interface Agent<TInput, TOutput> {
  readonly name: AgentName;
  run(input: TInput, context: AgentContext): Promise<AgentHandoff<TOutput>>;
}
