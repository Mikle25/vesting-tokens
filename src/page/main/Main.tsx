import { Flex, Heading } from "@chakra-ui/react";
import React from "react";
import InfoAboutBoughtToknes from "./components/InfoAboutBoughtToknes";
import BuyTokens from "./components/BuyTokens";
import { useAccount } from "wagmi";
import WalletConnect from "../../components/WalletConnect";

const Main = () => {
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <Flex
        justifyContent="center"
        alignItems="center"
        h="300px"
        gap="16px"
        padding="16px"
        border="1px solid"
        borderColor="gray.700"
        borderRadius="8px"
      >
        <WalletConnect />
      </Flex>
    );
  }
  return (
    <Flex flexDir="column" gap="10px">
      <Heading size="lg">Check your airdrop balance or buy $LEKS token</Heading>

      <Flex
        flexDir={["column", "row"]}
        justifyContent="space-between"
        gap="10px"
        minH="72px"
      >
        <InfoAboutBoughtToknes />

        <BuyTokens />
      </Flex>
    </Flex>
  );
};

export default Main;
