import { createContext, FC, PropsWithChildren, useMemo } from "react";
import { useChainId } from "wagmi";

interface IAddressesContract {
  tokenAddress: `0x${string}`;
  vestingAddress: `0x${string}`;
}

export const AddressesContractContext = createContext<IAddressesContract>({
  tokenAddress: "0x",
  vestingAddress: "0x"
});

const AddressesContractProvider: FC<PropsWithChildren> = ({ children }) => {
  const chainId = useChainId();

  const addresses = useMemo(() => {
    return obj[chainId];
  }, [chainId]);

  return (
    <AddressesContractContext.Provider value={{ ...addresses }}>
      {children}
    </AddressesContractContext.Provider>
  );
};

export default AddressesContractProvider;

import { polygonAmoy } from "wagmi/chains";

const obj: Record<
  number,
  { tokenAddress: `0x${string}`; vestingAddress: `0x${string}` }
> = {
  [polygonAmoy.id]: {
    tokenAddress: "0xD7234347b3A8C48ddE633AbF90D9dE1b69F8AB8a",
    vestingAddress: "0x671C1bfb7f888C6351089e5b97e6bec27f596327"
  }
};
