import { z } from "zod";

export const RegisterSchema = z.object({
  email: z.email(),
  iss: z.string().min(1),
  iat: z.number(),
  sub: z.string().min(1),
  exp: z.number(),
  calls: z.number().optional(),
  paymentToken: z.string().min(1),
  chain_id: z.number(),
  payloadMessage: z.string().min(1),
  signature: z.string().min(1),
  address: z.string().min(1),
  permit: z
    .object({
      owner: z.string(),
      spender: z.string(),
      value: z.string(),
      nonce: z.string(),
      deadline: z.string(),
    })
    .optional(),
  permitSignature: z.string().optional(),
});

export type RegisterBody = z.infer<typeof RegisterSchema>;
