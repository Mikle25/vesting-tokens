import { Flex, Image, Text } from "@chakra-ui/react";
import React from "react";
import WalletConnect from "../WalletConnect";
import Logo from "../../assets/logo.svg";

const AppHeader = () => {
  return (
    <Flex w="100%" py="10px" justifyContent="space-between">
      <Flex alignItems="center" gap="8px">
        <Image src={Logo} alt="Logo" w="30px" h="30px" />
        <Text fontSize="18px">Lecksis</Text>
      </Flex>
      <WalletConnect />
    </Flex>
  );
};

export default AppHeader;
