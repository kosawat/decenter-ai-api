export interface ProviderAdapter {
  name: string;

  chatCompletion(params: {
    model: string;
    messages: { role: string; content: string }[];
  }): Promise<{
    output: string;
    inputTokens: number;
    outputTokens: number;
    status: number;
    statusText: string;
  }>;
}
