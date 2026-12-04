import { Badge } from "@/components/ui/badge";
import { StockState } from "@/constants/stockState";
import { getStockState } from "@/lib/stockState";

type StockBadgeProps = {
  quantity: number;
  minimumQuantity: number;
  showInStock?: boolean;
};

export const StockBadge = ({
  quantity,
  minimumQuantity,
  showInStock = false,
}: StockBadgeProps) => {
  const state = getStockState(quantity, minimumQuantity);

  if (state === StockState.OUT) {
    return minimumQuantity > 0 ? (
      <Badge variant="destructive">Out of stock</Badge>
    ) : (
      <Badge className="text-muted-foreground" variant="secondary">
        Out of stock
      </Badge>
    );
  }

  if (state === StockState.LOW) {
    return (
      <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-400">
        Low stock
      </Badge>
    );
  }

  return showInStock ? <Badge variant="secondary">In stock</Badge> : null;
};
