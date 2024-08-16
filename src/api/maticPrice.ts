import { MaticPrice } from "./types";

const polygon_api_key = import.meta.env.VITE_POLYGON_API;

export const getMaticPrice = async (): Promise<MaticPrice> => {
  const api = await fetch(
    `https://api.polygonscan.com/api?module=stats&action=maticprice&apikey=${polygon_api_key}`
  );

  const { result } = await api.json();

  return result;
};
