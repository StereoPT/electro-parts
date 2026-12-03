"use client";

import { ComponentDetailsActions } from "@/components/components/ComponentDetailsActions";
import { StockBadge } from "@/components/components/StockBadge";
import { EmptyState } from "@/components/layout/EmptyState";
import { LoadingState } from "@/components/layout/LoadingState";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { adjustmentColumns } from "@/constants/adjustmentColumns";
import { useComponentAdjustments } from "@/hooks/adjustments/useComponentAdjustments";
import { useComponent } from "@/hooks/components/useComponent";
import { DataTable } from "@stereopt/data-table";
import { cn } from "cn";
import { History } from "lucide-react";

const historyColumns = adjustmentColumns.filter(
  (column) => column.id !== "component",
);

type ComponentDetailsProps = {
  componentId: string;
};

type FieldProps = {
  label: string;
  className?: string;
  children: React.ReactNode;
};

const Field = ({ label, className, children }: FieldProps) => (
  <div className={cn("flex flex-col gap-0.5", className)}>
    <dt className="text-muted-foreground text-xs uppercase tracking-wide">
      {label}
    </dt>
    <dd className="text-sm">{children}</dd>
  </div>
);

export const ComponentDetails = ({ componentId }: ComponentDetailsProps) => {
  const { data: component } = useComponent(componentId);
  const { data: adjustments } = useComponentAdjustments(componentId);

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
        <Card className="gap-0 py-0 lg:flex-row">
          <div className="flex flex-1 flex-col gap-4 py-4">
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-xl">{name}</CardTitle>
                <StockBadge
                  minimumQuantity={component.minimumQuantity}
                  quantity={component.quantity}
                  showInStock
                />
              </div>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-2 content-start gap-4 sm:grid-cols-3">
                <Field label="Manufacturer">{manufacturer || "-"}</Field>
                <Field label="Model">{model || "-"}</Field>
                <Field label="Category">
                  {category ? (
                    <Badge variant="outline">{category.name}</Badge>
                  ) : (
                    <Badge
                      className="text-muted-foreground"
                      variant="secondary"
                    >
                      Uncategorized
                    </Badge>
                  )}
                </Field>
                {description && (
                  <Field className="col-span-full" label="Description">
                    <p className="max-w-prose">{description}</p>
                  </Field>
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
    </>
  );
};
