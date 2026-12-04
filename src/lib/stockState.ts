import { StockState } from "@/constants/stockState";

export const getStockState = (
  quantity: number,
  minimumQuantity: number,
): StockState => {
  if (quantity === 0) return StockState.OUT;
  if (minimumQuantity > 0 && quantity <= minimumQuantity) return StockState.LOW;

  return StockState.OK;
};
