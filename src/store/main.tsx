import { createContext, FC, PropsWithChildren, useContext } from "react";
import useSWR from "swr";
import { useAccount, useConfig } from "wagmi";
import { readContract, multicall } from "@wagmi/core";
import { ONE_SECONDS } from "../constants";
import { useAddressesContext } from "../hooks/context/useAddressesContext";
import {
  VESTING_ABI__factory,
  TOKEN_ABI__factory
} from "../interfaces/typechain";
import { useTrxContext } from "./trxContext";
import { BigNumber } from "@ethersproject/bignumber";
import { getMaticPrice } from "../api/maticPrice";

interface IMainParams {
  data:
    | {
        vestingInfo: {
          symbol: string;
          amount: BigNumber;
          cliff: string;
          duration: string;
        }[];
        totalInfo: {
          amount: BigNumber;
          symbol: string;
        };
      }
    | undefined;
  isLoading: boolean;
  maticPrice?: string;
}

export const MainContext = createContext({} as IMainParams);

const MainProvider: FC<PropsWithChildren> = ({ children }) => {
  const { address } = useAccount();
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

  const fetcherPrice = async () => {
    try {
      const result = await getMaticPrice();

      localStorage.setItem("matic-price", JSON.stringify(result));

      return result;
    } catch (e) {
      console.error(e);
      const result = localStorage.getItem("matic-price");
      if (result) {
        return JSON.parse(result);
      }
    }
  };

  const { data: maticPrice } = useSWR(["matic-price"], fetcherPrice, {
    revalidateOnFocus: false,
    dedupingInterval: 60000
  });

  return (
    <MainContext.Provider
      value={{ data, isLoading, maticPrice: maticPrice?.maticusd }}
    >
      {children}
    </MainContext.Provider>
  );
};

export default MainProvider;

export const useMainContext = () => {
  return useContext(MainContext);
};
