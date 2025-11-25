import bcrypt from "bcryptjs";
import { RegisterBody } from "../schemas/auth.schema";
import server from "../server";
import { supabase } from "../lib/supabase";
import { verifyUserSignature } from "./signature.service";
import { defineChain } from "thirdweb";
import { executePermitWithRelayer, getPermitAllowance } from "./permit.service";

export interface RegisterResponse {
  permitTxHash?: string | undefined;
  token?: string;
  walletAddress?: string;
}

export async function registerUser(
  data: RegisterBody
): Promise<RegisterResponse> {
  // Verify payload signature
  const payloadMessage = JSON.stringify({
    iss: data.iss,
    iat: data.iat,
    sub: data.sub,
    exp: data.exp,
    calls: data.calls,
    paymentToken: data.paymentToken,
    chain_id: data.chain_id,
  });

  const isSignatureValid = await verifyUserSignature(
    data.address,
    payloadMessage,
    data.signature,
    defineChain(data.chain_id)
  );

  console.debug("Is User's signature valid: ", isSignatureValid);

  // If permit exists → execute with relayer
  let permitTx;
  if (data.permit && data.permitSignature) {
    permitTx = await executePermitWithRelayer(
      data.address,
      defineChain(data.chain_id),
      data.paymentToken,
      data.permit.spender,
      BigInt(data.permit.value),
      Number(data.permit.deadline),
      data.permitSignature
    );

    console.debug("Permit execution:", permitTx);

    const allowance = await getPermitAllowance(
      data.paymentToken,
      data.permit.owner,
      data.permit.spender,
      defineChain(data.chain_id)
    );

    console.debug("Permit allowance:", allowance);
  }

  const permitTxHash =
    permitTx && permitTx.transactionHash ? permitTx.transactionHash : undefined;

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

  return {
    permitTxHash,
    token,
    walletAddress: data.address,
  };
}
