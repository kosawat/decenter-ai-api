// Import the framework and instantiate it
import Fastify from "fastify";
import dotenv from "dotenv";

dotenv.config();

const server = Fastify({
  logger: true,
});

// Declare a route
server.get("/", async function handler(request, reply) {
  return { hello: "world" };
});

const start = async () => {
  // Run the server!
  try {
    await server.listen({ port: 4000 });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
