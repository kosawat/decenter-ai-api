import { Chain, ThirdwebClient } from "thirdweb";
import { GetBalanceResult } from "thirdweb/extensions/erc20";
import { getWalletBalance } from "thirdweb/wallets";
import { thirdwebClient } from "../lib/thirdweb";

// Retrieve the token balance for a given address on a specific chain.
export const fetchTokenBalance = async (
  address: string,
  chain: Chain,
  client: ThirdwebClient,
  tokenAddress: string
): Promise<GetBalanceResult> => {
  try {
    if (!client || !address || !chain) {
      throw new Error("Client, address, and chain are required");
    }
    const balance = await getWalletBalance({
      address,
      client: thirdwebClient,
      chain,
      tokenAddress,
    });

    return balance;
  } catch (err) {
    console.error(`Failed to fetch balance for address ${address}:`, err);
    throw new Error("Error retrieving token balance from Thirdweb");
  }
};
