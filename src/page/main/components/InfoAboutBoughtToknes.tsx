import {
  Flex,
  Text,
  Spinner,
  Center,
  Divider,
  Heading,
  Icon,
  Image
} from "@chakra-ui/react";
import { useAccount } from "wagmi";
import { formatUnits } from "@ethersproject/units";
import { useChainId } from "../../../hooks/useChainId";
import { BigNumber } from "@ethersproject/bignumber";
import moment from "moment";
import { MAX_BUY_TOKENS } from "../../../constants";
import { ArrowForwardIcon } from "@chakra-ui/icons";
import TokenIcon from "../../../assets/token.svg";
import WalletIcon from "../../../assets/wallet.svg";
import ChainIcon from "../../../assets/chain.svg";
import CalendarIcon from "../../../assets/calendar.svg";
import { shortenAddress } from "../../../utils";
import { useMainContext } from "../../../store/main";

const CommonItem = (icon: string, text: string) => {
  return (
    <Flex alignItems="center" gap="12px">
      <Image src={icon} boxSize={5} />
      <Text fontSize="16px">{text}</Text>
    </Flex>
  );
};

const InfoAboutBoughtToknes = () => {
  const { data, isLoading } = useMainContext();
  const { address } = useAccount();
  const currentChain = useChainId();

  return (
    <Flex flexDir="column" gap="20px" order={{ base: 2, lg: 0 }}>
      <Flex
        h="fit-content"
        minH="100px"
        w="100%"
        padding="16px"
        border="2px solid"
        borderColor="main.darkBlue"
        borderRadius="12px"
      >
        {isLoading ? (
          <Center w="100%">
            <Spinner
              thickness="4px"
              speed="0.65s"
              emptyColor="gray.200"
              color="blue.500"
              size="xl"
            />
          </Center>
        ) : data?.vestingInfo?.length ? (
          isLoading ? (
            <Center w="100%">
              <Spinner
                thickness="4px"
                speed="0.65s"
                emptyColor="gray.200"
                color="blue.500"
                size="xl"
              />
            </Center>
          ) : (
            <Flex w="100%" flexDir="column" gap="10px" h="500px">
              {CommonItem(WalletIcon, shortenAddress(address, 10, 10) ?? "")}
              {CommonItem(ChainIcon, currentChain?.name ?? "")}

              <Divider borderColor="main.darkBlue" />

              <Flex flexDir="column" gap="15px" overflow="auto">
                {data.vestingInfo?.map((e, i) => (
                  <Flex flexDir="column" gap="6px" key={i}>
                    <Flex gap="12px">
                      <Image src={TokenIcon} boxSize={5} />
                      <Text fontSize="16px">
                        {formatUnits(e?.amount)} {e?.symbol}
                      </Text>
                    </Flex>
                    <Flex gap="12px">
                      <Image src={CalendarIcon} boxSize={5} />
                      <Text fontSize="16px">
                        Cliff: {moment(e.cliff).format("DD.MM.YYYY")} | Vesting:{" "}
                        {moment(e.duration).format("DD.MM.YYYY")}
                      </Text>
                    </Flex>
                  </Flex>
                ))}
              </Flex>

              <Divider borderColor="main.darkBlue" />

              <Heading size="md">
                Total amount: {formatUnits(data.totalInfo.amount)}{" "}
                {data.totalInfo.symbol}
              </Heading>
            </Flex>
          )
        ) : (
          <Flex w="100%" gap="12px" alignItems="center" justifyContent="center">
            <Image src={TokenIcon} />
            <Text fontSize="16px">
              You don&apos;t have any $LEKS allocation. Buy now!
            </Text>
            <Icon as={ArrowForwardIcon} boxSize={8} />
          </Flex>
        )}
      </Flex>

      {data?.totalInfo.amount.lt(BigNumber.from(MAX_BUY_TOKENS)) &&
        !data?.totalInfo.amount.isZero() && (
          <Flex
            padding="16px"
            border="2px solid"
            borderColor="main.darkBlue"
            borderRadius="12px"
          >
            <Text>Want more? Buy here in a few clicks!</Text>
          </Flex>
        )}
    </Flex>
  );
};

export default InfoAboutBoughtToknes;
