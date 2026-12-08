"use client";

import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { ROUTES } from "@/constants/routes";
import { StockState } from "@/constants/stockState";
import { useCategories } from "@/hooks/categories/useCategories";
import { useComponents } from "@/hooks/components/useComponents";
import { getStockState } from "@/lib/stockState";
import { AlertTriangle, Cpu, PackageX, Tags } from "lucide-react";
import { useMemo } from "react";

export const Dashboard = () => {
  const { data: components } = useComponents();
  const { data: categories } = useCategories();

  const stockCounts = useMemo(() => {
    if (!components) return null;

    const counts = { low: 0, out: 0 };
    for (const { quantity, minimumQuantity } of components) {
      const state = getStockState(quantity, minimumQuantity);
      if (state === StockState.LOW) counts.low += 1;
      if (state === StockState.OUT) counts.out += 1;
    }

    return counts;
  }, [components]);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <DashboardCard
        href={ROUTES.components}
        icon={Cpu}
        title="Components"
        value={components?.length ?? "-"}
      />
      <DashboardCard
        href={ROUTES.categories}
        icon={Tags}
        title="Categories"
        value={categories?.length ?? "-"}
      />
      <DashboardCard
        href={ROUTES.components}
        icon={AlertTriangle}
        title="Low stock"
        value={stockCounts?.low ?? "-"}
      />
      <DashboardCard
        href={ROUTES.components}
        icon={PackageX}
        title="Out of stock"
        value={stockCounts?.out ?? "-"}
      />
    </div>
  );
};
