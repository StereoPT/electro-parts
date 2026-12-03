"use client";

import { CategoryBadge } from "@/components/categories/CategoryBadge";
import { Detail } from "@/components/components/Detail";
import { StockBadge } from "@/components/components/StockBadge";
import { EmptyState } from "@/components/layout/EmptyState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { adjustmentColumns } from "@/constants/adjustmentColumns";
import { useComponentAdjustments } from "@/hooks/adjustments/useComponentAdjustments";
import { useComponent } from "@/hooks/components/useComponent";
import { DataTable } from "@stereopt/data-table";
import { History } from "lucide-react";

const historyColumns = adjustmentColumns.filter(
  (column) => column.id !== "component",
);

type ComponentDetailsProps = {
  componentId: string;
};

export const ComponentDetails = ({ componentId }: ComponentDetailsProps) => {
  const { data: component } = useComponent(componentId);
  const { data: adjustments } = useComponentAdjustments(componentId);

  if (!component) {
    return <LoadingState />;
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <Card className="gap-0 py-0 lg:flex-row">
        <div className="flex flex-1 flex-col gap-4 py-4">
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-xl">{component.name}</CardTitle>
              <StockBadge
                minimumQuantity={component.minimumQuantity}
                quantity={component.quantity}
                showInStock
              />
            </div>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 content-start gap-4 sm:grid-cols-3">
              <Detail label="Manufacturer">
                {component.manufacturer || "-"}
              </Detail>
              <Detail label="Model">{component.model || "-"}</Detail>
              <Detail label="Category">
                <CategoryBadge category={component.category} />
              </Detail>
              {component.description && (
                <Detail className="col-span-full" label="Description">
                  <p className="max-w-prose">{component.description}</p>
                </Detail>
              )}
            </dl>
          </CardContent>
        </div>

        <dl className="grid grid-cols-2 divide-x border-t lg:w-48 lg:grid-cols-1 lg:divide-x-0 lg:divide-y lg:border-t-0 lg:border-l">
          <div className="flex flex-col items-center justify-center gap-1 p-4 text-center">
            <dt className="text-muted-foreground text-sm">Quantity</dt>
            <dd className="font-heading font-medium text-2xl tabular-nums">
              {component.quantity}
            </dd>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 p-4 text-center">
            <dt className="text-muted-foreground text-sm">Minimum</dt>
            <dd className="font-heading font-medium text-2xl tabular-nums">
              {component.minimumQuantity}
            </dd>
          </div>
        </dl>
      </Card>

      <section className="flex flex-1 flex-col gap-3">
        <h3 className="font-heading font-medium text-base">History</h3>
        {!adjustments ? (
          <LoadingState />
        ) : adjustments.length <= 0 ? (
          <EmptyState
            description="Record a purchase or usage to start this Component's history."
            icon={History}
            title="No adjustments yet"
          />
        ) : (
          <DataTable columns={historyColumns} data={adjustments} />
        )}
      </section>
    </div>
  );
};
