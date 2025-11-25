import {
  Chain,
  getContract,
  prepareContractCall,
  sendTransaction,
} from "thirdweb";

import { thirdwebClient } from "../lib/thirdweb";
import { privateKeyToAccount } from "thirdweb/wallets";

// Load relayer wallet
export const account = privateKeyToAccount({
  client: thirdwebClient,
  privateKey: process.env.RELAYER_PRIVATE_KEY!,
});

export async function executePermitWithRelayer(
  owner: string,
  chain: Chain,
  tokenAddress: string,
  spender: string,
  amount: bigint,
  deadline: number,
  permitSignature: string
) {
  try {
    // split signature into r, s, v
    const sig = permitSignature.slice(2);
    const r = "0x" + sig.slice(0, 64);
    const s = "0x" + sig.slice(64, 128);
    let v = Number("0x" + sig.slice(128, 130));
    if (v < 27) v += 27;

    // Load contract
    const contract = getContract({
      client: thirdwebClient,
      address: tokenAddress,
      chain,
    });

    // Prepare permit() call
    const transaction = await prepareContractCall({
      contract,
      method:
        "function permit(address owner,address spender,uint256 value,uint256 deadline,uint8 v,bytes32 r,bytes32 s)",
      params: [
        owner,
        spender,
        amount,
        BigInt(deadline),
        v,
        r as `0x${string}`,
        s as `0x${string}`,
      ],
    });

    // Send tx — relayer pays gas
    return await sendTransaction({
      account, // gas payer
      transaction,
    });
  } catch (err: any) {
    console.error("Permit execution failed", err);
    throw new Error("Permit execution failed");
  }
}
