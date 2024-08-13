import { useMemo } from "react";
import { useWalletClient } from "wagmi";
import { walletClientToSigner } from "../utils/ether";

export const useEthersSigner = ({ chainId }: { chainId?: number } = {}) => {
  const { data: walletClient } = useWalletClient({ chainId });
  return useMemo(
    () => (walletClient ? walletClientToSigner(walletClient) : undefined),
    [walletClient]
  );
};
