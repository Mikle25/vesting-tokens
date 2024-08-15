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
  Image,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  useMediaQuery
} from "@chakra-ui/react";
import { Connector, useAccount, useConnect, useDisconnect } from "wagmi";
import { shortenAddress } from "../utils";
import WalletIcon from "../assets/wallet.svg";
import WalletConnectIcon from "../assets/wallet-connect.svg";
import { CloseIcon, HamburgerIcon } from "@chakra-ui/icons";

const WalletConnect = () => {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const [isMobile] = useMediaQuery("(max-width: 500px)");

  const walletInfoComponent = (
    <>
      <Image src={WalletIcon} />
      <Text fontSize="16px">{shortenAddress(address as string)}</Text>
    </>
  );

  const disabledComponent = (
    <Button
      leftIcon={<CloseIcon boxSize={3} />}
      fontSize="14px"
      color="main.lightBlue"
      borderColor="main.lightBlue"
      _hover={{ bg: "transparent" }}
      variant="outline"
      onClick={() => {
        disconnect();
      }}
    >
      Disconnect
    </Button>
  );

  if (isConnected) {
    if (isMobile) {
      return (
        <Menu>
          <MenuButton
            as={IconButton}
            aria-label="Options"
            icon={<HamburgerIcon color="main.lightBlue" />}
            variant="outline"
            borderColor="main.lightBlue"
            _active={{ bg: "transparent" }}
            _hover={{ bg: "transparent" }}
            bg="transparent"
          />
          <MenuList>
            <MenuItem alignItems="center" gap="10px">
              {walletInfoComponent}
            </MenuItem>
            <MenuItem>{disabledComponent}</MenuItem>
          </MenuList>
        </Menu>
      );
    }

    return (
      <Flex alignItems="center" gap="10px">
        {walletInfoComponent}
        {disabledComponent}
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
    onClose();
  };

  const _connectors = connectors.map((e) => {
    if (!e.icon) {
      return { ...e, icon: WalletConnectIcon };
    }

    return e;
  });

  return (
    <>
      <Button
        size="sm"
        bg="main.lightBlue"
        color="white"
        fontSize="14px"
        h="41px"
        p="12px 16px"
        _hover={{ bg: "main.blue" }}
        onClick={onOpen}
      >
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
