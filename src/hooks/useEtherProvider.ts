import { useMemo } from "react";
import { usePublicClient } from "wagmi";
import { publicClientToProvider } from "../utils/ether";
import { PublicClient } from "viem";

export const useEthersProvider = ({ chainId }: { chainId?: number } = {}) => {
  const publicClient = usePublicClient({ chainId });
  return useMemo(
    () => publicClientToProvider(publicClient as PublicClient),
    [publicClient]
  );
};
