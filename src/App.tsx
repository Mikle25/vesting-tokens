import { ChakraProvider } from "@chakra-ui/react";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import wagmiConfig from "./utils/w3";
import theme from "./utils/theme";
import DefaultLayout from "./layout/DefaultLayout";
import { Routers } from "./router";
import AddressesContractProvider from "./store";
import TrxProvider from "./store/trxContext";

const queryClient = new QueryClient();

const App = () => {
  return (
    <ChakraProvider theme={theme}>
      <WagmiProvider config={wagmiConfig}>
        <QueryClientProvider client={queryClient}>
          <DefaultLayout>
            <AddressesContractProvider>
              <TrxProvider>
                <Routers />
              </TrxProvider>
            </AddressesContractProvider>
          </DefaultLayout>
        </QueryClientProvider>
      </WagmiProvider>
    </ChakraProvider>
  );
};

export default App;
