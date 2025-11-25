import bcrypt from "bcryptjs";
import { RegisterBody } from "../schemas/auth.schema";
import server from "../server";
import { supabase } from "../lib/supabase";

export interface RegisterResponse {
  permitTxHash?: string | undefined;
  token?: string;
  walletAddress?: string;
}

export async function registerUser(
  data: RegisterBody
): Promise<RegisterResponse> {
  // Generate a JWT Token
  const tokenPayload = {
    address: data.address,
    email: data.email,
    iat: Math.floor(Date.now() / 1000),
  };

  const token = server.jwt.sign({ tokenPayload }, {});

  // hash token before saving
  const hashedToken = await bcrypt.hash(token, 10);

  // Save user in Supabase Users table
  const { error } = await supabase.from("users").upsert({
    wallet: data.address,
    email: data.email,
    hashed_token: hashedToken,
  });

  if (error) {
    throw new Error(`Failed to save user: ${error.message}`);
  }

  const permitTxHash = data.permitSignature ? "0xPERMITTXHASH" : undefined;

  return {
    permitTxHash,
    token,
    walletAddress: data.address,
  };
}
