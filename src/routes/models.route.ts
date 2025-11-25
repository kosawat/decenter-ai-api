import { FastifyInstance } from "fastify";
import { getAllGitHubModelsController } from "../controllers/models.controller";

export default async function modelsRoutes(server: FastifyInstance) {
  server.get("/", getAllGitHubModelsController);
}
