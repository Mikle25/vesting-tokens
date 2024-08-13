import { Flex } from "@chakra-ui/react";
import React, { FC, PropsWithChildren } from "react";
import AppHeader from "../components/app/AppHeader";

const DefaultLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <Flex justify="center" w="100%" h="100vh">
      <Flex
        flexDir="column"
        gap="20px"
        w={{ base: "100%", xl: "1024px" }}
        px={{ base: "10px", xl: "0px" }}
      >
        <AppHeader />
        {children}
      </Flex>
    </Flex>
  );
};

export default DefaultLayout;
