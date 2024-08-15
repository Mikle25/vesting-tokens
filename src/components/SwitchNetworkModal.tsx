import {
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  Flex,
  Button
} from "@chakra-ui/react";
import { useEffect } from "react";
import { useAccount, useSwitchChain } from "wagmi";

const SwitchNetworkModal = () => {
  const { isConnected, chainId } = useAccount();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { chains, switchChain } = useSwitchChain();

  useEffect(() => {
    if (isConnected && chains.find((el) => el.id === chainId) === undefined) {
      onOpen();
    }
  }, [chainId, chains, isConnected]);

  return (
    <Modal
      closeOnOverlayClick={false}
      isOpen={isOpen}
      onClose={onClose}
      variant="wieb"
    >
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Switch network</ModalHeader>
        <ModalBody padding="20px 16px">
          <Flex gap="10px">
            {chains.map((c) => (
              <Button
                key={c.id}
                onClick={() => {
                  switchChain({ chainId: c.id });
                  onClose();
                }}
              >
                {c.name}
              </Button>
            ))}
          </Flex>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default SwitchNetworkModal;
