export const BUY_TOKENS_SCHEMAS = [
  (value: string) => {
    if (value === "" || value === null || value === undefined) {
      return "This field is required.";
    }
    return null;
  },
  (value: string) => {
    if (+value < 10) {
      return "Minimum number of tokens to purchase 10";
    }
    return null;
  },
  (value: string) => {
    if (+value > 15000) {
      return "Maximum number of tokens to purchase 15000";
    }
    return null;
  }
];
