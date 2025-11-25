import { GITHUB_MODEL_API_CONFIG } from "../utils/config";
import { FALLBACK_PRICING, MODEL_PRICES } from "../utils/pricing";

const GITHUB_API_URL = GITHUB_MODEL_API_CONFIG.GITHUB_MODELS_API_URL;

function mapCapabilities(cap: string[] = []) {
  return {
    chat: true, // any text-output LLM can chat
    embeddings: cap.includes("embeddings"),
    streaming: cap.includes("streaming"),
    reasoning: cap.includes("reasoning"),
    toolCalling: cap.includes("tool-calling"),
    agents: cap.includes("agents") || cap.includes("agentsV2"),
  };
}

export async function fetchAllGitHubModels() {
  const res = await fetch(`${GITHUB_API_URL}/catalog/models`);

  if (!res.ok) throw new Error("Failed to fetch GitHub models");

  const raw = await res.json();

  console.debug("Raw GitHub Models response:", raw);

  return raw.map((m: any) => {
    const pricing = MODEL_PRICES[m.id] ?? FALLBACK_PRICING;
    return {
      id: m.id,
      name: m.name,
      summary: m.summary,
      publisher: m.publisher,
      tags: m.tags || [],
      capabilities: mapCapabilities(m.capabilities || []),
      limits: {
        maxInputTokens: m.limits?.max_input_tokens || null,
        maxOutputTokens: m.limits?.max_output_tokens || null,
      },
      pricing: {
        input: pricing.input ?? null,
        output: pricing.output ?? null,
        cached: pricing.cached ?? null,
      },
      modalities: {
        input: m.supported_input_modalities || [],
        output: m.supported_output_modalities || [],
      },
      url: m.html_url,
    };
  });
}
