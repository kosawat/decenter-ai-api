import { z } from "zod";

export const RegisterSchema = z.object({
  email: z.email(),
  chainId: z.number(),
  iss: z.string().min(1),
  iat: z.number(),
  exp: z.number(),
  paymentToken: z.string().min(1),
  sub: z.string().min(1),
  signature: z.string().min(1),
  address: z.string().min(1),
  permit: z
    .object({
      owner: z.string().optional(),
      spender: z.string().optional(),
      value: z.string().optional(),
      nonce: z.string().optional(),
      deadline: z.string().optional(),
      signature: z.string().optional(),
    })
    .optional(),
  permitSignature: z.string().optional(),
});

export type RegisterBody = z.infer<typeof RegisterSchema>;
