import { Contract } from "@ethersproject/contracts";
import { useMemo } from "react";
import { useChainId } from "wagmi";
import { useEthersProvider } from "./useEtherProvider";
import { useEthersSigner } from "./useEtherSigner";

export const useContract = <T extends Contract = Contract>(
  address: string,
  ABI: any,
  withSignerIfPossible = true
) => {
  const chainId = useChainId();
  const publicClient = useEthersProvider({ chainId });
  const signer = useEthersSigner();

  return useMemo(() => {
    if (!publicClient) return null;

    const signerOrProvider = withSignerIfPossible
      ? signer ?? publicClient
      : publicClient;

    const contract = new Contract(address, ABI, signerOrProvider);

    return contract;
  }, [ABI, address, publicClient, signer, withSignerIfPossible]) as T;
};
