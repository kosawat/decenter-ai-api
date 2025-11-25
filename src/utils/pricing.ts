// Pricing structure based on GitHub Models billing:
// https://docs.github.com/en/billing/reference/costs-for-github-models

export interface ModelCost {
  input: number; // input price per 1M tokens
  output: number; // output price per 1M tokens
  cached?: number | null; // cached input per 1M tokens (optional)
}

// Prices in USD per 1M tokens
export const MODEL_PRICES: Record<string, ModelCost> = {
  "openai/gpt-4o": {
    input: 2.5,
    cached: 1.25,
    output: 10.0,
  },
  "openai/gpt-4o-mini": {
    input: 0.15,
    cached: 0.08,
    output: 0.6,
  },
  "openai/gpt-4.1-mini": {
    input: 0.4,
    cached: 0.1,
    output: 1.6,
  },
  "openai/gpt-4.1": {
    input: 2.0,
    cached: 0.5,
    output: 8.0,
  },
  "openai/phi-4": {
    input: 0.13,
    output: 0.5,
  },
  "openai/phi-4-mini-instruct": {
    input: 0.08,
    output: 0.3,
  },
  "openai/phi-4-multimodal-instruct": {
    input: 0.08,
    output: 0.32,
  },
  "openai/deepseek-r1": {
    input: 1.35,
    output: 5.4,
  },
  "openai/deepseek-r1-0528": {
    input: 1.35,
    output: 5.4,
  },
  "openai/deepseek-v3-0324": {
    input: 1.14,
    output: 4.56,
  },
  "openai/groq-3-mini": {
    input: 0.25,
    output: 1.27,
  },
  "openai/groq-3": {
    input: 3.0,
    output: 15.0,
  },
  "openai/llama-4-maverick-17b": {
    input: 0.25,
    output: 1.0,
  },
  "openai/llama-3.3-70b-instruct": {
    input: 0.71,
    output: 0.71,
  },
};

// Fallback model pricing if unknown model is used
export const FALLBACK_PRICING: ModelCost = {
  input: 0.2,
  output: 0.2,
};

/**
 * Calculates the price in USD based on token usage.
 * @param model - model name used
 * @param inputTokens - number of input tokens
 * @param outputTokens - number of output tokens
 */
export function calculatePrice(
  model: string,
  inputTokens: number,
  outputTokens: number
): number {
  const pricing = MODEL_PRICES[model] ?? FALLBACK_PRICING;

  const inputCost = (inputTokens / 1_000_000) * pricing.input;
  const outputCost = (outputTokens / 1_000_000) * pricing.output;

  const total = inputCost + outputCost;

  return Number(total.toFixed(6)); // avoid floating noise
}
