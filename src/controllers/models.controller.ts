import { FastifyReply, FastifyRequest } from "fastify";
import { fetchAllGitHubModels } from "../services/models.service";

export async function getAllGitHubModelsController(
  req: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const models = await fetchAllGitHubModels();
    reply.status(200).send({ data: models, count: models.length });
  } catch (error: any) {
    req.server.log.error(error);
    reply.status(500).send({
      error: true,
      message: "Failed to fetch models",
    });
  }
}
