import { http, createConfig } from "wagmi";
import { mainnet, polygon, polygonAmoy } from "wagmi/chains";
import { injected, walletConnect } from "wagmi/connectors";

const projectId = import.meta.env.VITE_WALLET_CONNECT_KEY;

export const config = createConfig({
  chains: [polygon, polygonAmoy],
  connectors: [injected(), walletConnect({ projectId })],
  transports: {
    [mainnet.id]: http(),
    [polygon.id]: http(),
    [polygonAmoy.id]: http()
  }
});

export default config;
