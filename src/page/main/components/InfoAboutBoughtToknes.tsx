import {
  Flex,
  Text,
  Spinner,
  Center,
  Divider,
  Heading,
  Icon
} from "@chakra-ui/react";
import { useAccount, useConfig } from "wagmi";
import { useAddressesContext } from "../../../hooks/context/useAddressesContext";
import {
  TOKEN_ABI__factory,
  VESTING_ABI__factory
} from "../../../interfaces/typechain";
import { formatUnits } from "@ethersproject/units";
import { useChainId } from "../../../hooks/useChainId";
import { readContract, multicall } from "@wagmi/core";
import useSWR from "swr";
import { BigNumber } from "@ethersproject/bignumber";
import moment from "moment";
import { ONE_SECONDS } from "../../../constants";
import { useTrxContext } from "../../../store/trxContext";
import { shortenAddress } from "../../../utils";
import { ArrowForwardIcon } from "@chakra-ui/icons";

const InfoAboutBoughtToknes = () => {
  const { address } = useAccount();
  const currentChain = useChainId();
  const config = useConfig();
  const { isStatuse } = useTrxContext();

  const { vestingAddress, tokenAddress } = useAddressesContext();

  const fetcher = async () => {
    try {
      const vestingCount = await readContract(config, {
        address: vestingAddress as `0x${string}`,
        abi: VESTING_ABI__factory.abi,
        functionName: "getBeneficiaryVestingCount",
        args: [address as `0x${string}`]
      });

      const _count = Array.from(
        Array(Number(vestingCount.toString())),
        (_, i) => i
      );

      const symbol = await readContract(config, {
        abi: TOKEN_ABI__factory.abi,
        address: tokenAddress,
        functionName: "symbol"
      });

      const vestingInfoContract = _count.map((el) => ({
        address: vestingAddress as `0x${string}`,
        abi: VESTING_ABI__factory.abi,
        functionName: "getVestingScheduleByAddressAndIndex",
        args: [address as `0x${string}`, el]
      }));

      const vestingInfoResp = await multicall(config, {
        contracts: vestingInfoContract
      });

      let totalAmount = BigNumber.from(0);

      const vestingInfo = vestingInfoResp.map((e) => {
        const result = e.result as any;

        totalAmount = totalAmount.add(BigNumber.from(result.totalAmount));

        return {
          symbol: symbol,
          amount: BigNumber.from(result?.totalAmount),
          cliff: new Date(Number(result?.cliff) * ONE_SECONDS).toISOString(),
          duration: new Date(
            Number(result?.duration) * ONE_SECONDS
          ).toISOString()
        };
      });

      return {
        vestingInfo,
        totalInfo: {
          amount: totalAmount,
          symbol: symbol
        }
      };
    } catch (e) {
      console.error(e);
    }
  };

  const { data, isLoading } = useSWR([address, isStatuse], fetcher, {
    fallbackData: {
      vestingInfo: [],
      totalInfo: {
        amount: BigNumber.from(0),
        symbol: ""
      }
    }
  });

  return (
    <Flex
      order={["2", "0"]}
      h="fit-content"
      minH="100px"
      w="100%"
      padding="16px"
      border="1px solid"
      borderColor="gray.700"
      borderRadius="8px"
    >
      {data?.vestingInfo?.length ? (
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
            <Text fontWeight="600">
              Your adddress: {shortenAddress(address, 10, 10)}
            </Text>
            <Text fontWeight="600">Network: {currentChain?.name}</Text>

            <Divider />

            <Flex flexDir="column" gap="15px" overflow="auto">
              {data.vestingInfo?.map((e, i) => (
                <Flex flexDir="column" gap="6px" key={i}>
                  <Text>
                    {formatUnits(e?.amount)} {e?.symbol}
                  </Text>
                  <Text>
                    Cliff: {moment(e.cliff).format("DD.MM.YYYY")} | Vesting:{" "}
                    {moment(e.duration).format("DD.MM.YYYY")}
                  </Text>
                </Flex>
              ))}
            </Flex>

            <Divider />

            <Heading size="md">
              Total amount: {formatUnits(data.totalInfo.amount)}{" "}
              {data.totalInfo.symbol}
            </Heading>
          </Flex>
        )
      ) : (
        <Flex w="100%" gap="10px" alignItems="center" justifyContent="center">
          <Text>Not available. Proceed to purchase</Text>
          <Icon as={ArrowForwardIcon} boxSize={10} />
        </Flex>
      )}
    </Flex>
  );
};

export default InfoAboutBoughtToknes;
