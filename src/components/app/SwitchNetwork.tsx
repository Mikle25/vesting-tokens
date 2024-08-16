import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Image
} from "@chakra-ui/react";
import React from "react";
import { useAccount, useSwitchChain } from "wagmi";
import { polygon, polygonAmoy } from "wagmi/chains";

const getIcons = (id?: number) => {
  if (!id) return "";
  switch (id) {
    case polygon.id:
    case polygonAmoy.id:
      return "https://assets.coingecko.com/coins/images/16547/standard/arb.jpg?1721358242";
    default:
      return "";
  }
};

const SwitchNetwork = () => {
  const { chain, isConnected } = useAccount();
  const { chains, switchChain } = useSwitchChain();
  return (
    <Menu>
      {isConnected && (
        <MenuButton
          as={Button}
          bg="transparent"
          p="0px"
          _hover={{ bg: "transparent" }}
          _active={{ bg: "transparent" }}
          rightIcon={<ChevronDownIcon color="white" />}
        >
          <Image src={getIcons(chain?.id)} boxSize={5} />
        </MenuButton>
      )}
      <MenuList>
        {chains.map((c) => (
          <MenuItem
            key={c.id}
            color={chain?.id === c.id ? "main.lightBlue" : ""}
            onClick={() => switchChain({ chainId: c.id })}
          >
            {c.name}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default SwitchNetwork;
