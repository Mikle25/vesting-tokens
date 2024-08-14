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
import { useAccount, useSwitchChain } from "wagmi";

const SwitchNetwork = () => {
  const { chainId } = useAccount();
  const { isOpen, onClose } = useDisclosure({ defaultIsOpen: true });
  const { chains, switchChain } = useSwitchChain();

  if (chains.find((el) => el.id === chainId) !== undefined) {
    return <></>;
  }

  return (
    <Modal
      closeOnOverlayClick={false}
      isOpen={isOpen}
      onClose={onClose}
      variant="wieb"
    >
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Wallet connect</ModalHeader>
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

export default SwitchNetwork;
