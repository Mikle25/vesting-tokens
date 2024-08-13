import {
  JsonRpcProvider,
  Network,
  Web3Provider
} from "@ethersproject/providers";
import { Account, Chain, Client, HttpTransport, Transport } from "viem";
import type { PublicClient } from "viem";

export const publicClientToProvider = (publicClient: PublicClient) => {
  const { chain, transport } = publicClient;
  const network = {
    chainId: chain?.id,
    name: chain?.name,
    ensAddress: chain?.contracts?.ensRegistry?.address
  } as Network;

  if (transport.type === "fallback") {
    const providers = (transport.transports as ReturnType<HttpTransport>[]).map(
      ({ value }) => new JsonRpcProvider(value?.url, network)
    );
    if (providers.length >= 1) {
      return providers[0];
    }
  }

  return new JsonRpcProvider(transport.url, network);
};

export const walletClientToSigner = (
  client: Client<Transport, Chain, Account>
) => {
  const { account, chain, transport } = client;
  const network = {
    chainId: chain?.id,
    name: chain?.name,
    ensAddress: chain?.contracts?.ensRegistry?.address
  };

  const provider = new Web3Provider(transport, network);
  const signer = provider.getSigner(account.address);

  return signer;
};
