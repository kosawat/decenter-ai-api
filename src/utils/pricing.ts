export const pricePer1k: Record<string, number> = {
  "gpt-4o-mini": 0.15, // example rate
  "gpt-4.1": 5.0, // example rate
};

export function calculatePrice(model: string, input: number, output: number) {
  const rate = pricePer1k[model] || 0.2; // fallback

  const totalTokens = input + output;
  const price = (totalTokens / 1000) * rate;

  return Number(price.toFixed(6));
}
