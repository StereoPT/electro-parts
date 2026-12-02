"use client";

import { ComponentDetailsActions } from "@/components/components/ComponentDetailsActions";
import { StockBadge } from "@/components/components/StockBadge";
import { EmptyState } from "@/components/layout/EmptyState";
import { LoadingState } from "@/components/layout/LoadingState";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { adjustmentColumns } from "@/constants/adjustmentColumns";
import { useComponentAdjustments } from "@/hooks/adjustments/useComponentAdjustments";
import { useComponent } from "@/hooks/components/useComponent";
import { DataTable } from "@stereopt/data-table";
import { History } from "lucide-react";
import { useMemo } from "react";

// The history belongs to one Component, so its name column is redundant.
const historyColumns = adjustmentColumns.filter(
  (column) => column.id !== "component",
);

type ComponentDetailsProps = {
  componentId: string;
};

type StatProps = {
  label: string;
  value: number | string;
  hint: string;
};

const Stat = ({ label, value, hint }: StatProps) => (
  <Card size="sm">
    <CardHeader>
      <CardDescription>{label}</CardDescription>
      <CardTitle className="text-2xl tabular-nums">{value}</CardTitle>
      <CardDescription className="text-xs">{hint}</CardDescription>
    </CardHeader>
  </Card>
);

export const ComponentDetails = ({ componentId }: ComponentDetailsProps) => {
  const { data: component } = useComponent(componentId);
  const { data: adjustments } = useComponentAdjustments(componentId);

  const totals = useMemo(() => {
    if (!adjustments) return null;

    return adjustments.reduce(
      (sum, { kind, units }) => {
        if (kind === "PURCHASE") sum.purchased += units;
        else sum.used += units;
        return sum;
      },
      { purchased: 0, used: 0 },
    );
  }, [adjustments]);

  // Also covers the moment after a delete, before navigating back to the table.
  if (!component) {
    return (
      <>
        <PageHeader title="Component" />
        <div className="flex flex-1 flex-col p-4">
          <LoadingState />
        </div>
      </>
    );
  }

  const { name, model, manufacturer, category, description } = component;

  return (
    <>
      <PageHeader
        actions={<ComponentDetailsActions component={component} />}
        title="Component"
      />

      <div className="flex flex-1 flex-col gap-6 p-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-heading font-medium text-xl">{name}</h2>
            <StockBadge
              minimumQuantity={component.minimumQuantity}
              quantity={component.quantity}
              showInStock
            />
          </div>
          {model && <p className="text-muted-foreground text-sm">{model}</p>}
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {manufacturer && (
              <span className="text-muted-foreground">{manufacturer}</span>
            )}
            {category ? (
              <Badge variant="outline">{category.name}</Badge>
            ) : (
              <Badge className="text-muted-foreground" variant="secondary">
                Uncategorized
              </Badge>
            )}
          </div>
          {description && <p className="max-w-prose text-sm">{description}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat
            hint="Baseline plus Adjustments"
            label="Quantity"
            value={component.quantity}
          />
          <Stat
            hint={
              component.minimumQuantity > 0 ? "Wanted on hand" : "Not tracked"
            }
            label="Minimum quantity"
            value={component.minimumQuantity}
          />
          <Stat
            hint="Summed from Adjustments"
            label="Units purchased"
            value={totals?.purchased ?? "-"}
          />
          <Stat
            hint="Summed from Adjustments"
            label="Units used"
            value={totals?.used ?? "-"}
          />
        </div>
        <p className="-mt-3 text-muted-foreground text-xs">
          Purchased and used are summed from Adjustments only, so purchased
          minus used does not equal the Quantity, which also holds the starting
          baseline.
        </p>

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
    </>
  );
};
