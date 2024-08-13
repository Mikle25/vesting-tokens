import { useContract } from "./useContract";
import { VESTING_ABI as ABI } from "../abi";
import { VESTING_ABI } from "../interfaces/typechain";

const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS;

export const useVestingContract = (address?: string) => {
  return useContract<VESTING_ABI>(address ?? contractAddress, ABI);
};
