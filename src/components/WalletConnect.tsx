import {
  Button,
  Flex,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
  useDisclosure,
  Image
} from "@chakra-ui/react";
import React from "react";
import { Connector, useAccount, useConnect, useDisconnect } from "wagmi";
import { shortenAddress } from "../utils";

import WalletConnectIcon from "../assets/wallet-connect.svg";

const WalletConnect = () => {
  const { address, isConnected, chain } = useAccount();
  const { disconnect } = useDisconnect();

  if (isConnected) {
    return (
      <Flex alignItems="center" gap="10px">
        <Text color="blue.600">{chain?.name}</Text>
        <Text color="blue.600">{shortenAddress(address as string)}</Text>
        <Button
          size="sm"
          colorScheme="blue"
          variant="outline"
          onClick={() => {
            disconnect();
          }}
        >
          Disconnect
        </Button>
      </Flex>
    );
  }

  return <WalletModal />;
};

export default WalletConnect;

const WalletModal = () => {
  const { connectors, connect } = useConnect();
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleConnect = (connector: Connector) => {
    connect({ connector });
  };

  const _connectors = connectors.map((e) => {
    if (!e.icon) {
      return { ...e, icon: WalletConnectIcon };
    }

    return e;
  });

  return (
    <>
      <Button size="sm" colorScheme="blue" onClick={onOpen}>
        Connect Wallet
      </Button>

      <Modal isOpen={isOpen} onClose={onClose} variant="wieb">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Wallet connect</ModalHeader>
          <ModalCloseButton />
          <ModalBody padding="20px 16px">
            <Flex flexDir="column" gap="20px">
              {_connectors.map((connector) => (
                <Flex
                  alignItems="center"
                  cursor="pointer"
                  gap="12px"
                  key={connector.name}
                  onClick={() => handleConnect(connector)}
                >
                  <Image src={connector?.icon} w="35px" h="35px" />
                  <Text fontSize="20px" fontWeight="600">
                    {connector.name}
                  </Text>
                </Flex>
              ))}
            </Flex>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};
