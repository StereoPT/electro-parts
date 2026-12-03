export type StockState = "out" | "low" | "ok";

// Out of stock is Quantity 0. Low stock is above 0 and at or below a set
// Minimum Quantity, so the two never overlap.
export const getStockState = (
  quantity: number,
  minimumQuantity: number,
): StockState => {
  if (quantity === 0) return "out";
  if (minimumQuantity > 0 && quantity <= minimumQuantity) return "low";

  return "ok";
};
