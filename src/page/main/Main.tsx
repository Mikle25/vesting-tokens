import { Flex, Grid, Heading, Text } from "@chakra-ui/react";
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
        flexDir="column"
        justifyContent="center"
        alignItems="center"
        w="100%"
        h="300px"
        gap="16px"
        padding="16px"
        border="2px solid"
        borderColor="main.darkBlue"
        borderRadius="12px"
      >
        <Text textAlign="center" fontSize="24px" fontWeight="500">
          Check your airdrop balance <br /> or buy the $LEKS token
        </Text>
        <WalletConnect />
      </Flex>
    );
  }
  return (
    <Flex flexDir="column" gap="25px" w="100%">
      <Heading fontSize="24px">
        Check your airdrop balance or buy $LEKS token
      </Heading>

      <Grid
        gridTemplateColumns={{ base: "1fr", lg: "1fr 1fr" }}
        gap="20px"
        mb="20px"
      >
        <InfoAboutBoughtToknes />

        <BuyTokens />
      </Grid>
    </Flex>
  );
};

export default Main;
