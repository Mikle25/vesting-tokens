import { parseUnits, formatUnits } from "@ethersproject/units";
import { MAX_BUY_TOKENS, MIN_BUY_TOKENS } from ".";
import { BigNumber } from "@ethersproject/bignumber";

export const BUY_TOKENS_SCHEMAS = [
  (value: string) => {
    if (value === "" || value === null || value === undefined) {
      return "This field is required.";
    }
    return null;
  },
  (value: string) => {
    if (parseUnits(value).lt(BigNumber.from(MIN_BUY_TOKENS))) {
      return `Minimum number of tokens to purchase ${formatUnits(
        MIN_BUY_TOKENS
      )}`;
    }
    return null;
  },
  (value: string) => {
    if (parseUnits(value).gt(BigNumber.from(MAX_BUY_TOKENS))) {
      return `Maximum number of tokens to purchase ${formatUnits(
        MAX_BUY_TOKENS
      )}`;
    }
    return null;
  }
];
