import { FastifyInstance } from "fastify";
import {
  registerController,
  verifyController,
} from "../controllers/auth.controller";

export default async function authRoutes(fastify: FastifyInstance) {
  fastify.post("/register", registerController);
  fastify.get("/verify", verifyController);
}
