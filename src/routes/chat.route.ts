import { FastifyInstance } from "fastify";
import { createChatCompletion } from "../controllers/chat.controller";

export default async function chatRoutes(server: FastifyInstance) {
  server.post("/completion", createChatCompletion);
}
