import {
  Box,
  Button,
  Flex,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
  useDisclosure
} from "@chakra-ui/react";
import React, { useEffect } from "react";
import {
  Connector,
  useAccount,
  useChainId,
  useConnect,
  useDisconnect,
  useSwitchChain
} from "wagmi";
import { shortenAddress } from "../utils";

const WalletConnect = () => {
  const { address, isConnected, chainId } = useAccount();
  const { disconnect } = useDisconnect();
  const chainIdProvider = useChainId();

  const { chains, switchChain } = useSwitchChain();

  useEffect(() => {
    if (chains.find((el) => el.id === chainId) === undefined) {
      switchChain({ chainId: chainIdProvider });
    }
  }, [chainId, chainIdProvider, chains, switchChain]);

  if (isConnected) {
    return (
      <Flex alignItems="center" gap="5px">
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
          <ModalBody>
            <Flex flexDir="column" gap="5px">
              {connectors.map((connector) => (
                <Box
                  cursor="pointer"
                  key={connector.name}
                  onClick={() => handleConnect(connector)}
                >
                  {connector.name}
                </Box>
              ))}
            </Flex>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};
