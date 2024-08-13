import { TOKEN_ABI, TOKEN_ABI__factory } from "../interfaces/typechain";
import { useContract } from "./useContract";

const tokenAddress = import.meta.env.VITE_CONTRACT_TOKEN_ADDRESS;

export const useTokenContract = (address: string) => {
  return useContract<TOKEN_ABI>(
    address ?? tokenAddress,
    TOKEN_ABI__factory.abi
  );
};
