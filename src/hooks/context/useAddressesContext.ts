import { useContext } from "react";
import { AddressesContractContext } from "../../store";

export const useAddressesContext = () => {
  return useContext(AddressesContractContext);
};
