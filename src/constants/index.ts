export const ONE_SECONDS = 1000;

// vesting = 5m
// cliff = 4m

export const VESTING_PARAMS = {
  dateStart: Math.floor(Date.now() / ONE_SECONDS),
  dateLocked: Math.floor(1 * 86400),
  duration: Math.floor(new Date("2024-08-15").getTime() / ONE_SECONDS),
  interval: 86400,
  revocable: true
};

export const MAX_BUY_TOKENS = 15000;

export const EXCHANGE_RATE = 0.000001;

export * from "./formSchemas";
export * from "./stepsTrx";
