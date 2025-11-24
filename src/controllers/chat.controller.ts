import { FastifyRequest, FastifyReply } from "fastify";
import { chatCompletionService } from "../services/chat.service";

export const createChatCompletion = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const body = request.body as {
    model: string;
    messages: { role: string; content: string }[];
  };

  const result = await chatCompletionService(body);

  return reply.send(result);
};
