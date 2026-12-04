"use client";

import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { ROUTES } from "@/constants/routes";
import { useCategories } from "@/hooks/categories/useCategories";
import { useComponents } from "@/hooks/components/useComponents";
import { Cpu, Tags } from "lucide-react";

export const Dashboard = () => {
  const { data: components } = useComponents();
  const { data: categories } = useCategories();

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
    </div>
  );
};
