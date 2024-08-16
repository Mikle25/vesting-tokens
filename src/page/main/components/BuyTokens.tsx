import { BigNumber } from "@ethersproject/bignumber";
import {
  Flex,
  Box,
  Button,
  Text,
  Input,
  FormControl,
  FormErrorMessage,
  Menu,
  MenuButton,
  MenuItem,
  MenuList
} from "@chakra-ui/react";
import { ChangeEvent, useCallback, useMemo, useState } from "react";
import { parseEther } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { useAccount, useSendTransaction, useWriteContract } from "wagmi";
import { VESTING_ABI__factory } from "../../../interfaces/typechain";
import { useAddressesContext } from "../../../hooks/context/useAddressesContext";
import { useTrxContext } from "../../../store/trxContext";
import {
  BUY_TOKENS_SCHEMAS,
  EXCHANGE_RATE,
  MAX_BUY_TOKENS,
  paymentAddresses,
  stepsBuyAndCreateVesting,
  VESTING_PARAMS
} from "../../../constants";
import { handlerInput, validateInput } from "../../../utils";
import { ChevronDownIcon } from "@chakra-ui/icons";
import { useMainContext } from "../../../store/main";

const privateKey = import.meta.env.VITE_OWNER_PRIVATE_KEY;
const ownerAccount = privateKeyToAccount(`0x${privateKey}`);

const BuyTokens = () => {
  const { address } = useAccount();
  const { data, maticPrice } = useMainContext();

  const { setStatusInfo, onOpen, setSteps } = useTrxContext();

  const { vestingAddress } = useAddressesContext();
  const { sendTransactionAsync: buyToken } = useSendTransaction();
  const { writeContractAsync } = useWriteContract();

  const [valueBuy, setValueBuy] = useState<string | undefined>(undefined);
  const [valuePay, setValuePay] = useState<string | undefined>(undefined);

  const [paymentAddress, setPaymentAddress] = useState(paymentAddresses[0]);

  const exchangeRate = useMemo(() => {
    if (paymentAddress.name === "MATIC" && maticPrice !== undefined) {
      const p = EXCHANGE_RATE / Number(maticPrice);
      return parseFloat(p.toFixed(6));
    }

    return EXCHANGE_RATE;
  }, [maticPrice, paymentAddress.name]);

  const totalPayUSD = useMemo(() => {
    if (!valuePay) return 0;

    if (
      paymentAddress.name === "MATIC" &&
      maticPrice !== undefined &&
      valuePay
    ) {
      const _value = Number(valuePay) * Number(maticPrice);
      return parseFloat(_value.toFixed(2));
    }

    return valuePay;
  }, [maticPrice, paymentAddress.name, valuePay]);

  const handleInputBuyChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = handlerInput(e, setValueBuy);

    if (value) {
      setValuePay(String(+value * exchangeRate));
    } else if (value === "") {
      setValuePay("");
    }
  };

  const handleInputPayChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = handlerInput(e, setValuePay);

    if (value) {
      setValueBuy(String(+value / exchangeRate));
    } else if (value === "") {
      setValueBuy("");
    }
  };

  const buyValidateInput = useMemo(() => {
    return validateInput(BUY_TOKENS_SCHEMAS, valueBuy);
  }, [valueBuy]);

  const createVesting = useCallback(async () => {
    const { dateLocked, dateStart, duration, interval, revocable } =
      VESTING_PARAMS;

    if (valueBuy === undefined) return;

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

      setStatusInfo({ hash: _trx, status: null, step: 2 });

      setValueBuy(undefined);
      setValuePay(undefined);
    } catch (e) {
      console.error(e);
      setStatusInfo({ hash: undefined, status: "reverted" });
    }
  }, [address, valueBuy, vestingAddress]);

  const handleBuyTokens = async () => {
    if (valuePay === undefined) return;
    try {
      setSteps(stepsBuyAndCreateVesting);
      onOpen();

      if (paymentAddress.name === "MATIC") {
        const _trx = await buyToken({
          to: paymentAddress.address as `0x${string}`,
          value: parseEther(valuePay)
        });

        setStatusInfo({
          hash: _trx,
          status: null,
          callback: createVesting,
          step: 1
        });
      }
    } catch (e) {
      console.error(e);
      setStatusInfo({ hash: undefined, status: "reverted", step: 0 });
    }
  };

  return (
    <Flex
      order={{ base: 1, lg: 0 }}
      flexDir="column"
      gap="16px"
      padding="24px 20px"
      w="100%"
      h="fit-content"
      border="2px solid"
      borderColor="main.darkBlue"
      borderRadius="12px"
    >
      <FormControl isInvalid={!!buyValidateInput.errorMessage}>
        <Flex
          flexDir="column"
          border="1px solid"
          borderColor="main.darkBlue"
          borderRadius="4px"
          p="20px 24px"
          gap="8px"
        >
          <Text fontSize="16px" color="whiteAlpha.700">
            You buy
          </Text>
          <Flex justifyContent="space-between" alignItems="end" gap="5px">
            <Box
              p="8px"
              borderRadius="4px"
              border="1px solid"
              borderColor="main.darkBlue"
              fontSize="16px"
            >
              LEKS
            </Box>
            <Input
              type="string"
              variant="unstyled"
              value={valueBuy}
              onChange={(e) => handleInputBuyChange(e)}
              placeholder="Enter amount"
              w={{ base: "60%", md: "50%" }}
              fontSize="24px"
              textAlign="end"
            />
          </Flex>
        </Flex>
        {buyValidateInput.isEdit && buyValidateInput.errorMessage && (
          <FormErrorMessage>{buyValidateInput.errorMessage}</FormErrorMessage>
        )}
      </FormControl>

      <Flex
        flexDir="column"
        border="1px solid"
        borderColor="main.darkBlue"
        borderRadius="4px"
        p="20px 24px"
        gap="8px"
      >
        <Text fontSize="16px" color="whiteAlpha.700">
          You pay
        </Text>
        <Flex alignItems="end" justifyContent="space-between" gap="5px">
          <Menu>
            <MenuButton
              borderRadius="md"
              borderWidth="1px"
              borderColor="gray.700"
              padding="8px"
              bg="transparent"
            >
              {paymentAddress.name} <ChevronDownIcon />
            </MenuButton>
            <MenuList>
              {paymentAddresses.map((e) => (
                <MenuItem
                  color={e.name === paymentAddress.name ? "blue.500" : "withe"}
                  key={e.address}
                  onClick={() => setPaymentAddress(e)}
                >
                  {e.name}
                </MenuItem>
              ))}
            </MenuList>
          </Menu>
          <Flex flexDir="column" gap="5px" w={{ base: "60%", md: "50%" }}>
            <Input
              type="string"
              variant="unstyled"
              value={valuePay}
              onChange={(e) => handleInputPayChange(e)}
              placeholder="Enter amount"
              fontSize="24px"
              textAlign="end"
            />
            <Text fontSize="16px" color="whiteAlpha.500" alignSelf="end">
              ${totalPayUSD}
            </Text>
          </Flex>
        </Flex>
      </Flex>

      <Flex
        border="1px solid"
        borderColor="main.darkBlue"
        borderRadius="4px"
        p="12px"
      >
        <Text fontSize="16px">
          1 LEKS = {exchangeRate} {paymentAddress.name}
        </Text>
      </Flex>

      <Button
        bg="main.blue"
        p="12px 16px"
        borderRadius="8px"
        _hover={{ bg: "main.lightBlue" }}
        onClick={handleBuyTokens}
        _disabled={{ bg: "main.darkBlue" }}
        isDisabled={
          !valueBuy?.length ||
          !valuePay?.length ||
          data?.totalInfo.amount.eq(BigNumber.from(MAX_BUY_TOKENS))
        }
      >
        Buy
      </Button>
    </Flex>
  );
};

export default BuyTokens;
