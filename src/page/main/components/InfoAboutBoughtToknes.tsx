import { Flex, Text, Spinner, Center } from "@chakra-ui/react";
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

      console.log("vestingInfoResp", vestingInfoResp);

      return vestingInfoResp.map((e) => {
        const result = e.result as any;
        return {
          symbol: symbol,
          amount: BigNumber.from(result?.totalAmount),
          cliff: new Date(Number(result?.cliff) * ONE_SECONDS).toISOString(),
          duration: new Date(
            Number(result?.duration) * ONE_SECONDS
          ).toISOString()
        };
      });
    } catch (e) {
      console.error(e);
    }
  };

  const { data, isLoading } = useSWR([address, isStatuse], fetcher, {
    fallbackData: []
  });

  return (
    <Flex
      h="fit-content"
      minH="100px"
      w="100%"
      padding="16px"
      border="1px solid"
      borderColor="gray.700"
      borderRadius="8px"
    >
      {data?.length ? (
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
          <Flex flexDir="column" gap="10px">
            <Text>{address}</Text>
            <Text>{currentChain?.name}</Text>

            <Flex flexDir="column" gap="15px">
              {data?.map((e, i) => (
                <Flex flexDir="column" key={i}>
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
          </Flex>
        )
      ) : (
        <Flex w="100%" alignItems="center" justifyContent="center">
          <Text>Not available</Text>
        </Flex>
      )}
    </Flex>
  );
};

export default InfoAboutBoughtToknes;
