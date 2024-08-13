import {
  Flex,
  Box,
  Button,
  Text,
  Input,
  FormControl,
  FormErrorMessage
} from "@chakra-ui/react";
import { ChangeEvent, useCallback, useMemo, useState } from "react";
import { parseEther } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { useAccount, useSendTransaction, useWriteContract } from "wagmi";
import { VESTING_ABI__factory } from "../../../interfaces/typechain";
import { useAddressesContext } from "../../../hooks/context/useAddressesContext";
import { useChainId } from "../../../hooks/useChainId";
import { useTrxContext } from "../../../store/trxContext";
import {
  BUY_TOKENS_SCHEMAS,
  EXCHANGE_RATE,
  VESTING_PARAMS
} from "../../../constants";
import { handlerInput, validateInput } from "../../../utils";

const privateKey = import.meta.env.VITE_OWNER_PRIVATE_KEY;
const ownerAccount = privateKeyToAccount(`0x${privateKey}`);

const BuyTokens = () => {
  const { setStatusInfo, onOpen } = useTrxContext();
  const { address } = useAccount();
  const { vestingAddress } = useAddressesContext();
  const currentChain = useChainId();
  const { sendTransactionAsync: buyToken } = useSendTransaction();
  const { writeContractAsync } = useWriteContract();

  const [valueBuy, setValueBuy] = useState("");
  const [valuePay, setValuePay] = useState("");

  const handleInputBuyChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = handlerInput(e, setValueBuy);

    if (value) {
      setValuePay(String(+value * EXCHANGE_RATE));
    } else if (value === "") {
      setValuePay("");
    }
  };

  const handleInputPayChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = handlerInput(e, setValuePay);

    if (value) {
      setValueBuy(String(+value / EXCHANGE_RATE));
    } else if (value === "") {
      setValueBuy("");
    }
  };

  const buyErrorMessage = useMemo(() => {
    return validateInput(BUY_TOKENS_SCHEMAS, valueBuy);
  }, [valueBuy]);

  const createVesting = useCallback(async () => {
    const { dateLocked, dateStart, duration, interval, revocable } =
      VESTING_PARAMS;

    try {
      const _trx = await writeContractAsync({
        abi: VESTING_ABI__factory.abi,
        address: vestingAddress,
        functionName: "createVestingSchedule",
        args: [
          address as `0x${string}`,
          BigInt(dateStart),
          BigInt(dateLocked),
          BigInt(duration),
          BigInt(interval),
          revocable,
          parseEther(valueBuy)
        ],
        account: ownerAccount
      });

      setStatusInfo({ hash: _trx, status: null });

      setValueBuy("");
      setValuePay("");
    } catch (e) {
      console.error(e);
      setStatusInfo({ hash: undefined, status: "reverted" });
    }
  }, [address, valueBuy, vestingAddress]);

  const handleBuyTokens = async () => {
    try {
      onOpen();
      const _trx = await buyToken({
        to: "0xff5a640A3e5f5A1a3b08B0841e069e255f76D3C7",
        value: parseEther(valuePay)
      });

      setStatusInfo({ hash: _trx, status: null, callback: createVesting });
    } catch (e) {
      console.error(e);
      setStatusInfo({ hash: undefined, status: "reverted" });
    }
  };

  return (
    <Flex
      flexDir="column"
      gap="16px"
      padding="16px"
      w="100%"
      h="fit-content"
      border="1px solid"
      borderColor="gray.700"
      borderRadius="8px"
    >
      <FormControl isInvalid={!!buyErrorMessage}>
        <Flex
          flexDir="column"
          border="1px solid"
          borderColor="gray.700"
          borderRadius="8px"
          p="10px 16px"
        >
          <Text>You buy</Text>
          <Flex justifyContent="space-between" gap="5px">
            <Box>LEKS</Box>
            <Input
              type="string"
              variant="unstyled"
              value={valueBuy}
              onChange={(e) => handleInputBuyChange(e)}
              placeholder="Enter amount"
              w="50%"
            />
          </Flex>
        </Flex>
        <FormErrorMessage>{buyErrorMessage}</FormErrorMessage>
      </FormControl>

      <Flex
        flexDir="column"
        border="1px solid"
        borderColor="gray.700"
        borderRadius="8px"
        p="10px"
      >
        <Text>You pay</Text>
        <Flex alignItems="center" justifyContent="space-between" gap="5px">
          <Box>{currentChain?.nativeCurrency.symbol}</Box>
          <Input
            type="string"
            variant="unstyled"
            max={15000}
            value={valuePay}
            onChange={(e) => handleInputPayChange(e)}
            placeholder="Enter amount"
            w="50%"
          />
        </Flex>
      </Flex>

      <Flex
        border="1px solid"
        borderColor="gray.700"
        borderRadius="8px"
        p="10px"
      >
        <Text>
          1 LEKS = {EXCHANGE_RATE} {currentChain?.nativeCurrency.symbol}
        </Text>
      </Flex>

      <Button
        colorScheme="blue"
        onClick={handleBuyTokens}
        isDisabled={!valueBuy.length || !valuePay.length}
      >
        Buy
      </Button>
    </Flex>
  );
};

export default BuyTokens;
