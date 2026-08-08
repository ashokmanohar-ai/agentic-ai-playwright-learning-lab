import type { TokenUsage } from './contracts.js';

export interface ModelRequest { system: string; user: string; maxOutputTokens: number }
export interface ModelResponse { content: string; model: string; usage: TokenUsage }
export interface ModelProvider { complete(request: ModelRequest): Promise<ModelResponse> }
export interface ModelPricing { inputPerMillionUsd: number; outputPerMillionUsd: number }
export interface ModelBudget { inputTokens: number; outputTokens: number; costUsd: number }

export class DisabledModelProvider implements ModelProvider {
  async complete(_request: ModelRequest): Promise<ModelResponse> {
    throw new Error('AI runtime is disabled. Set AI_ENABLED=true and configure a provider explicitly.');
  }
}

export class OpenAiCompatibleProvider implements ModelProvider {
  constructor(
    private readonly endpoint: string,
    private readonly apiKey: string,
    private readonly model: string,
    private readonly pricing: ModelPricing,
  ) {}

  async complete(request: ModelRequest): Promise<ModelResponse> {
    if (!this.endpoint || !this.apiKey || !this.model) throw new Error('AI endpoint, API key, and model are required.');
    const response = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${this.apiKey}` },
      body: JSON.stringify({ model: this.model, messages: [{ role: 'system', content: request.system }, { role: 'user', content: request.user }], max_tokens: request.maxOutputTokens }),
    });
    if (!response.ok) throw new Error(`Model provider returned HTTP ${response.status}.`);
    const body = await response.json() as { choices?: Array<{ message?: { content?: string } }>; usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number } };
    const input = body.usage?.prompt_tokens ?? 0;
    const output = body.usage?.completion_tokens ?? 0;
    const estimatedCostUsd = (input * this.pricing.inputPerMillionUsd + output * this.pricing.outputPerMillionUsd) / 1_000_000;
    return {
      content: body.choices?.[0]?.message?.content ?? '',
      model: this.model,
      usage: { input, output, total: body.usage?.total_tokens ?? input + output, estimatedCostUsd },
    };
  }
}

export class BudgetedModelProvider implements ModelProvider {
  private usage: TokenUsage = { input: 0, output: 0, total: 0, estimatedCostUsd: 0 };

  constructor(private readonly delegate: ModelProvider, private readonly budget: ModelBudget, private readonly pricing: ModelPricing) {}

  async complete(request: ModelRequest): Promise<ModelResponse> {
    const estimatedInput = Math.ceil((request.system.length + request.user.length) / 4);
    const projectedInput = this.usage.input + estimatedInput;
    const projectedOutput = this.usage.output + request.maxOutputTokens;
    const projectedCost = this.usage.estimatedCostUsd
      + (estimatedInput * this.pricing.inputPerMillionUsd + request.maxOutputTokens * this.pricing.outputPerMillionUsd) / 1_000_000;
    if (projectedInput > this.budget.inputTokens || projectedOutput > this.budget.outputTokens || projectedCost > this.budget.costUsd) {
      throw new Error('Model request blocked by the configured token or cost budget.');
    }
    const response = await this.delegate.complete(request);
    this.usage = {
      input: this.usage.input + response.usage.input,
      output: this.usage.output + response.usage.output,
      total: this.usage.total + response.usage.total,
      estimatedCostUsd: this.usage.estimatedCostUsd + response.usage.estimatedCostUsd,
    };
    if (this.usage.input > this.budget.inputTokens || this.usage.output > this.budget.outputTokens || this.usage.estimatedCostUsd > this.budget.costUsd) {
      throw new Error('Model provider exceeded the configured actual-usage budget; further output is blocked.');
    }
    return response;
  }

  currentUsage(): Readonly<TokenUsage> { return { ...this.usage }; }
}
