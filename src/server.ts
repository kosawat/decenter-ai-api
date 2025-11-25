import Fastify from "fastify";
import dotenv from "dotenv";
import corsPlugin from "./plugins/cors";
import jwtPlugin from "./plugins/jwt";
import chatRoutes from "./routes/chat.route";
import modelsRoutes from "./routes/models.route";
import authRoutes from "./routes/auth.route";

dotenv.config();

const PORT = Number(process.env.PORT ?? 4000);
const HOST = process.env.HOST ?? "0.0.0.0";

const server = Fastify({
  logger: true,
});

// Register plugins
server.register(corsPlugin);
server.register(jwtPlugin);

// Register Routes
server.register(chatRoutes, { prefix: "/api/chats" });
server.register(modelsRoutes, { prefix: "/api/models" });
server.register(authRoutes, { prefix: "/api/auth" });

// Root
server.get("/", async () => {
  return { message: "DeCenter AI API server is running..." };
});

// Health check route
server.get("/health", async () => ({ status: "ok" }));

// Global error handler
server.setErrorHandler((error: any, request, reply) => {
  server.log.error(error);

  const statusCode = error.statusCode || 500;
  const message = error.message || "Internal Server Error";

  reply.status(statusCode).send({
    error: true,
    message,
  });
});

export default server;

// Start server
const start = async () => {
  // Run the server!
  try {
    await server.listen({ port: PORT, host: HOST });
    server.log.info(`Server listening at ${HOST}:${PORT}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();

// Graceful shutdown
process.on("SIGINT", () => {
  server.log.info("SIGINT received. Closing server...");
  server.close();
});

process.on("SIGTERM", () => {
  server.log.info("SIGTERM received. Closing server...");
  server.close();
});
