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
  Link,
  Stepper,
  Step,
  Box,
  StepDescription,
  StepIcon,
  StepIndicator,
  StepNumber,
  StepSeparator,
  StepStatus,
  StepTitle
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
import { generateExplorerLink, shortenAddress } from "../utils";

type Statuse = "success" | "waiting" | "reverted" | null;

type Steps = {
  title: string;
  description: string;
};

interface StatuseInfo {
  hash: `0x${string}` | undefined;
  status: Statuse;
  callback?: () => void;
  step?: number;
}

const defaultStatus = {
  hash: undefined,
  status: null,
  step: 0
};

interface ITrxContext {
  onOpen: () => void;
  setStatusInfo: (args: StatuseInfo) => void;
  setSteps: (args: Steps[]) => void;
  isStatuse?: boolean;
}

export const TrxContext = createContext<ITrxContext>({
  onOpen: () => null,
  setStatusInfo: () => null,
  setSteps: () => null
});

const TrxProvider: FC<PropsWithChildren> = ({ children }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const client = useClient();

  const [steps, setSteps] = useState<Steps[]>([]);

  const [{ hash, status, callback, step }, setStatusInfo] =
    useState<StatuseInfo>(defaultStatus);
  const { data } = useWaitForTransactionReceipt({
    hash: hash
  });

  const isStatuse = useMemo(() => data?.status === "success", [data?.status]);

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
    if (
      (data?.status === "success" || status === "success") &&
      steps.length === step
    ) {
      return (
        <Flex flexDir="column" gap="10px">
          <Heading>Success!</Heading>

          <Link
            href={generateExplorerLink(
              client?.chain.blockExplorers?.default.url,
              hash,
              "trx"
            )}
            target="_blank"
          >
            {shortenAddress(hash, 7, 7)}
          </Link>
        </Flex>
      );
    }
    if (data?.status === "reverted" || status === "reverted") {
      return (
        <Flex flexDir="column">
          <Heading>Error</Heading>
        </Flex>
      );
    }

    return (
      <>
        <Spinner size="lg" />

        <Stepper w="100%" index={step ?? 0}>
          {steps.map((_step, index) => (
            <Step key={index}>
              <StepIndicator>
                <StepStatus
                  complete={<StepIcon />}
                  incomplete={<StepNumber />}
                  active={<StepNumber />}
                />
              </StepIndicator>

              <Box flexShrink="0">
                <StepTitle>{_step.title}</StepTitle>
                <StepDescription>{_step.description}</StepDescription>
              </Box>

              <StepSeparator />
            </Step>
          ))}
        </Stepper>
      </>
    );
  }, [data?.status, status, step, steps, hash, client]);

  return (
    <TrxContext.Provider value={{ onOpen, setStatusInfo, setSteps, isStatuse }}>
      {children}
      <Modal
        closeOnOverlayClick={false}
        isOpen={isOpen}
        onClose={handleClose}
        isCentered
        variant="wieb"
      >
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody
            display="flex"
            justifyContent="center"
            alignItems="center"
            minH="150px"
          >
            <Flex
              flexDir="column"
              gap="20px"
              h="100%"
              w="100%"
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
