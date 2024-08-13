import { useChainId as useChainIdDefault } from "wagmi";
import config from "../utils/w3";

export const useChainId = () => {
  const chainId = useChainIdDefault();
  const currentChain = config.chains.find((e) => e.id === chainId);

  return currentChain;
};
