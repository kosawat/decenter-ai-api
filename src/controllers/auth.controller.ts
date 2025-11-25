import { FastifyRequest, FastifyReply } from "fastify";
import { RegisterSchema, RegisterBody } from "../schemas/auth.schema";
import { registerUser } from "../services/auth.service";
import server from "../server";
import { supabase } from "../lib/supabase";

export async function registerController(
  request: FastifyRequest<{ Body: RegisterBody }>,
  reply: FastifyReply
) {
  try {
    // Validate request
    const body = RegisterSchema.parse(request.body);

    const response = await registerUser(body);

    return reply.code(200).send(response);
  } catch (err: any) {
    return reply.code(400).send({ error: true, message: err.message });
  }
}

export async function verifyController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const authHeader = request.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return reply.code(401).send({ error: true, message: "Missing token" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return reply.code(401).send({ error: true, message: "Missing token" });
    }

    // Verify JWT
    const decoded: any = server.jwt.verify(token);

    console.debug("Decoded token", decoded);

    // Fetch user from Supabase to ensure token exists and is valid
    const { data: user, error } = await supabase
      .from("users")
      .select("email, wallet")
      .eq("wallet", decoded.tokenPayload.address)
      .single();

    if (error || !user) {
      return reply.code(401).send({ error: true, message: "Invalid token" });
    }

    return reply.code(200).send({
      email: user.email,
      wallet: user.wallet,
    });
  } catch (err: any) {
    return reply.code(401).send({ error: true, message: "Invalid token" });
  }
}
