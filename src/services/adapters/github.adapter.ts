import { GITHUB_MODEL_API_CONFIG } from "../../utils/config";
import { ProviderAdapter } from "./provider.types";

const GITHUB_API_URL = GITHUB_MODEL_API_CONFIG.GITHUB_MODELS_API_URL;
const GITHUB_MODEL_API_KEY = GITHUB_MODEL_API_CONFIG.GITHUB_MODEL_API_KEY;

/**
 * Calls the GitHub Models API to generate a chat completion.
 * @param params.model - model identifier (e.g., "gpt-4o-mini")
 * @param params.messages - array of messages in OpenAI-style chat format
 * @returns output text plus token usage
 */
export const GitHubAdapter: ProviderAdapter = {
  name: "github",

  async chatCompletion({ model, messages }) {
    const url = `${GITHUB_API_URL}/inference/chat/completions`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GITHUB_MODEL_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages,
      }),
    });

    console.log("Chat Completion Response", response);

    const data = await response.json();

    const text = data.choices?.[0]?.message?.content || "";

    return {
      output: text,
      inputTokens: data.usage?.prompt_tokens ?? 0,
      outputTokens: data.usage?.completion_tokens ?? 0,
      status: response.status,
      statusText: response.statusText,
    };
  },
};
