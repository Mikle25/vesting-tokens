import { Flex, Icon, Image, Link, Text } from "@chakra-ui/react";
import React from "react";
import WalletConnect from "../WalletConnect";
import Logo from "../../assets/logo.svg";
import { ArrowForwardIcon } from "@chakra-ui/icons";
import SwitchNetwork from "./SwitchNetwork";

const AppHeader = () => {
  return (
    <Flex
      w="100%"
      minH="55px"
      py="10px"
      alignItems="center"
      justifyContent="space-between"
    >
      <Flex alignItems="center" gap="8px">
        <Flex alignItems="center" gap="8px">
          <Image src={Logo} alt="Logo" w="30px" h="30px" />
          <Text display={{ base: "none", md: "block" }} color="main.lightBlue" fontSize="18px">
            Lecksis
          </Text>
        </Flex>

        <Flex
          as={Link}
          href="https://lecksis.com/"
          alignItems="center"
          _hover={{ textDecoration: "none" }}
          gap="5px"
        >
          <Icon
            as={ArrowForwardIcon}
            color="main.blue"
            transform="rotate(180deg)"
          />
          <Text color="main.blue">back to website</Text>
        </Flex>
      </Flex>

      <Flex alignItems="center" gap="26px">
        <SwitchNetwork />
        <WalletConnect />
      </Flex>
    </Flex>
  );
};

export default AppHeader;
