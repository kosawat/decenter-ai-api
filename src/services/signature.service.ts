import { verifyEOASignature, verifySignature } from "thirdweb/auth";
import { thirdwebClient } from "../lib/thirdweb";
import { Chain } from "thirdweb";

export async function verifyUserSignature(
  address: string,
  message: string,
  signature: string,
  chain: Chain
) {
  console.debug("Verify Payload message:", message);
  console.debug("Verify Signature", signature);
  console.debug("Verify Address", address);
  console.debug("Verify Chain", chain);

  const isValid = await verifySignature({
    address,
    message,
    signature,
    client: thirdwebClient,
    chain,
  });

  if (!isValid) {
    throw new Error("Invalid signature");
  }

  return true;
}
