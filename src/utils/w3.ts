import { http, createConfig } from "wagmi";
import { mainnet, polygon, polygonAmoy } from "wagmi/chains";
import { injected, metaMask, walletConnect } from "wagmi/connectors";

const projectId = "";

export const config = createConfig({
  chains: [polygonAmoy],
  connectors: [injected(), walletConnect({ projectId }), metaMask()],
  transports: {
    [mainnet.id]: http(),
    [polygon.id]: http(),
    [polygonAmoy.id]: http()
  }
});

export default config;
