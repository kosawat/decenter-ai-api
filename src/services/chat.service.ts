import { GitHubAdapter } from "./adapters/github.adapter";
import { calculatePrice } from "../utils/pricing";

export async function chatCompletionService(body: {
  model: string;
  messages: { role: string; content: string }[];
}) {
  const adapter = GitHubAdapter;

  // Call provider adapter
  const result = await adapter.chatCompletion(body);

  // Compute cost
  const cost = calculatePrice(
    body.model,
    result.inputTokens,
    result.outputTokens
  );

  return {
    provider: adapter.name,
    model: body.model,
    output: result.output,
    usage: {
      inputTokens: result.inputTokens,
      outputTokens: result.outputTokens,
      costUSD: cost,
    },
    providerStatus: result.status,
    providerStatusText: result.statusText,
  };
}
