"use client";

import { Detail } from "@/components/components/Detail";
import { EmptyState } from "@/components/layout/EmptyState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { componentColumns } from "@/constants/componentColumns";
import { useCategory } from "@/hooks/categories/useCategory";
import { useCategoryComponents } from "@/hooks/categories/useCategoryComponents";
import { getStockState } from "@/lib/stockState";
import { DataTable } from "@stereopt/data-table";
import { Cpu } from "lucide-react";

const categoryComponentColumns = componentColumns.filter(
  (column) => column.id !== "category" && column.id !== "actions",
);

type CategoryDetailsProps = {
  categoryId: string;
};

export const CategoryDetails = ({ categoryId }: CategoryDetailsProps) => {
  const { data: category } = useCategory(categoryId);
  const { data: components } = useCategoryComponents(categoryId);

  if (!category) {
    return <LoadingState />;
  }

  const stats = (components ?? []).reduce(
    (sum, { quantity, minimumQuantity }) => {
      const state = getStockState(quantity, minimumQuantity);

      sum.unitsInStock += quantity;
      if (state === "low") sum.low += 1;
      if (state === "out") sum.out += 1;

      return sum;
    },
    { unitsInStock: 0, low: 0, out: 0 },
  );

  return (
    <div className="flex flex-1 flex-col gap-6">
      <Card className="gap-0 py-0 lg:flex-row">
        <div className="flex flex-1 flex-col gap-4 py-4">
          <CardHeader>
            <CardTitle className="text-xl">{category.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <dl>
              <Detail label="Components">{components?.length ?? "-"}</Detail>
            </dl>
          </CardContent>
        </div>

        <dl className="grid grid-cols-3 divide-x border-t lg:w-96 lg:border-t-0 lg:border-l">
          <div className="flex flex-col items-center justify-center gap-1 p-4 text-center">
            <dt className="text-muted-foreground text-sm">Units in stock</dt>
            <dd className="font-heading font-medium text-2xl tabular-nums">
              {components ? stats.unitsInStock : "-"}
            </dd>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 p-4 text-center">
            <dt className="text-muted-foreground text-sm">Low stock</dt>
            <dd className="font-heading font-medium text-2xl tabular-nums">
              {components ? stats.low : "-"}
            </dd>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 p-4 text-center">
            <dt className="text-muted-foreground text-sm">Out of stock</dt>
            <dd className="font-heading font-medium text-2xl tabular-nums">
              {components ? stats.out : "-"}
            </dd>
          </div>
        </dl>
      </Card>

      <section className="flex flex-1 flex-col gap-3">
        <h3 className="font-heading font-medium text-base">Components</h3>
        {!components ? (
          <LoadingState />
        ) : components.length <= 0 ? (
          <EmptyState
            description="Assign this Category to a Component to see it here."
            icon={Cpu}
            title="No components in this category"
          />
        ) : (
          <DataTable columns={categoryComponentColumns} data={components} />
        )}
      </section>
    </div>
  );
};
