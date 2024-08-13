import { ChangeEvent } from "react";

const explorerType = {
  trx: "tx"
};

export const shortenAddress = (address?: string, start = 5, end = 4) => {
  if (!address) return "";
  return address.slice(0, start) + "..." + address.slice(-end);
};

export const handlerInput = (
  e: ChangeEvent<HTMLInputElement>,
  callback: (e: string) => void
) => {
  if (/^(?![.,])\d*(\.|,)?\d*$/.test(e.target.value)) {
    const value = e.target.value.replace(",", ".");
    callback(value);
    return value;
  }
};

export const generateExplorerLink = (
  url: string | undefined,
  hash: string | undefined,
  type: keyof typeof explorerType
) => {
  if (url === undefined || hash === undefined) return "";
  return `${url}/${explorerType[type]}/${hash}`;
};
