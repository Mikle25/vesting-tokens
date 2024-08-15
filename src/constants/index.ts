export const ONE_SECONDS = 1000;

// cliff = 4m = 10368000

export const VESTING_PARAMS = {
  dateStart: Math.floor(Date.now() / ONE_SECONDS),
  dateLocked: 10368000,
  duration: Math.floor(new Date("2024-08-15").getTime() / ONE_SECONDS),
  interval: 86400,
  revocable: true
};

// 4M = 4000000000000000000000000
export const MAX_BUY_TOKENS = "4000000000000000000000000";
export const MIN_BUY_TOKENS = "4000000000000000000000";

// for stable token
export const EXCHANGE_RATE = 0.0035;

export * from "./formSchemas";
export * from "./stepsTrx";
export * from "./paymentAddresses";
