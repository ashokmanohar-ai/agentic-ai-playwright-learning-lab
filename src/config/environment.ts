import 'dotenv/config';
import { z } from 'zod';

const environmentSchema = z.object({
  TEST_ENV: z.string().default('local'),
  BASE_URL: z.url().default('http://127.0.0.1:4173'),
  API_BASE_URL: z.url().default('http://127.0.0.1:4173/api'),
  HEADLESS: z.enum(['true', 'false']).default('true'),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
  AI_ENABLED: z.enum(['true', 'false']).default('false'),
  AI_PROVIDER: z.string().default('openai-compatible'),
  AI_MODEL: z.string().default(''),
  AI_ENDPOINT: z.string().default(''),
  AI_API_KEY: z.string().default(''),
  AI_INPUT_TOKEN_BUDGET: z.coerce.number().int().positive().default(4000),
  AI_OUTPUT_TOKEN_BUDGET: z.coerce.number().int().positive().default(1500),
  AI_COST_BUDGET_USD: z.coerce.number().nonnegative().default(0.25),
  AI_INPUT_PRICE_PER_MILLION_USD: z.coerce.number().nonnegative().default(0),
  AI_OUTPUT_PRICE_PER_MILLION_USD: z.coerce.number().nonnegative().default(0),
  ALLOW_AGENT_EXECUTION: z.enum(['true', 'false']).default('false'),
  ALLOW_HEALING_WRITE: z.enum(['true', 'false']).default('false'),
});

export interface Environment {
  name: string;
  baseUrl: string;
  apiBaseUrl: string;
  headless: boolean;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
  ai: {
    enabled: boolean;
    provider: string;
    model: string;
    endpoint: string;
    apiKey: string;
    inputTokenBudget: number;
    outputTokenBudget: number;
    costBudgetUsd: number;
    inputPricePerMillionUsd: number;
    outputPricePerMillionUsd: number;
  };
  permissions: { execute: boolean; writeHealing: boolean };
}

export function loadEnvironment(source: Record<string, string | undefined> = process.env): Environment {
  const result = environmentSchema.safeParse(source);
  if (!result.success) {
    throw new Error(`Invalid environment configuration: ${z.prettifyError(result.error)}`);
  }
  const value = result.data;
  return {
    name: value.TEST_ENV,
    baseUrl: value.BASE_URL,
    apiBaseUrl: value.API_BASE_URL,
    headless: value.HEADLESS === 'true',
    logLevel: value.LOG_LEVEL,
    ai: {
      enabled: value.AI_ENABLED === 'true',
      provider: value.AI_PROVIDER,
      model: value.AI_MODEL,
      endpoint: value.AI_ENDPOINT,
      apiKey: value.AI_API_KEY,
      inputTokenBudget: value.AI_INPUT_TOKEN_BUDGET,
      outputTokenBudget: value.AI_OUTPUT_TOKEN_BUDGET,
      costBudgetUsd: value.AI_COST_BUDGET_USD,
      inputPricePerMillionUsd: value.AI_INPUT_PRICE_PER_MILLION_USD,
      outputPricePerMillionUsd: value.AI_OUTPUT_PRICE_PER_MILLION_USD,
    },
    permissions: {
      execute: value.ALLOW_AGENT_EXECUTION === 'true',
      writeHealing: value.ALLOW_HEALING_WRITE === 'true',
    },
  };
}
