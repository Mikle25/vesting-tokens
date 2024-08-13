import {
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalCloseButton,
  ModalBody,
  Flex,
  Spinner,
  Heading,
  Link
} from "@chakra-ui/react";
import {
  createContext,
  FC,
  PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import { useClient, useWaitForTransactionReceipt } from "wagmi";
import { generateExplorerLink } from "../utils";

type Statuse = "success" | "waiting" | "reverted" | null;

interface StatuseInfo {
  hash: `0x${string}` | undefined;
  status: Statuse;
  callback?: () => void;
}

const defaultStatus = {
  hash: undefined,
  status: null
};

interface ITrxContext {
  onOpen: () => void;
  setStatusInfo: (args: StatuseInfo) => void;
}

export const TrxContext = createContext<ITrxContext>({
  onOpen: () => null,
  setStatusInfo: () => null
});

const TrxProvider: FC<PropsWithChildren> = ({ children }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const client = useClient();
  console.log("🚀 ~ client:", client?.chain.blockExplorers?.default.url);

  const [{ hash, status, callback }, setStatusInfo] =
    useState<StatuseInfo>(defaultStatus);
  const { data } = useWaitForTransactionReceipt({
    hash: hash
  });

  const handleClose = () => {
    onClose();
    setStatusInfo(defaultStatus);
  };

  useEffect(() => {
    if (data?.status === "success" && callback) {
      callback();
    }
  }, [callback, data?.status]);

  const statuse = useMemo(() => {
    if (data?.status === "success" || status === "success") {
      return (
        <Flex flexDir="column">
          <Heading>Success!</Heading>
        </Flex>
      );
    }
    if (data?.status === "reverted" || status === "reverted") {
      return (
        <Flex flexDir="column" gap="10px">
          <Heading>Error</Heading>
          <Link
            href={generateExplorerLink(
              client?.chain.blockExplorers?.default.url,
              hash,
              "trx"
            )}
            target="_blank"
          >
            {hash}
          </Link>
        </Flex>
      );
    }

    return (
      <>
        <Spinner size="lg" />

        <Heading>Waiting</Heading>
      </>
    );
  }, [data?.status, status]);

  return (
    <TrxContext.Provider value={{ onOpen, setStatusInfo }}>
      {children}
      <Modal
        closeOnOverlayClick={false}
        isOpen={isOpen}
        onClose={handleClose}
        isCentered
        variant="wieb"
        size="xs"
      >
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody minH="100px">
            <Flex
              flexDir="column"
              gap="20px"
              justifyContent="center"
              alignItems="center"
            >
              {statuse}
            </Flex>
          </ModalBody>
        </ModalContent>
      </Modal>
    </TrxContext.Provider>
  );
};

export default TrxProvider;

export const useTrxContext = () => {
  return useContext(TrxContext);
};
