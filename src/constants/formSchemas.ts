import { MAX_BUY_TOKENS, MIN_BUY_TOKENS } from ".";

export const BUY_TOKENS_SCHEMAS = [
  (value: string) => {
    if (value === "" || value === null || value === undefined) {
      return "This field is required.";
    }
    return null;
  },
  (value: string) => {
    if (+value < MIN_BUY_TOKENS) {
      return `Minimum number of tokens to purchase ${MIN_BUY_TOKENS}`;
    }
    return null;
  },
  (value: string) => {
    if (+value > MAX_BUY_TOKENS) {
      return `Maximum number of tokens to purchase ${MAX_BUY_TOKENS}`;
    }
    return null;
  }
];
