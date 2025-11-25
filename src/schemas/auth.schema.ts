import { z } from "zod";

export const RegisterSchema = z.object({
  email: z.email(),
  chain_id: z.number(),
  calls: z.number().optional(),
  iss: z.string().min(1),
  iat: z.number(),
  exp: z.number(),
  paymentToken: z.string().min(1),
  sub: z.string().min(1),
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
