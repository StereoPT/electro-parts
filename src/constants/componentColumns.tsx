"use client";

import type { ComponentRow } from "@/actions/components/GetComponents";
import { CategoryBadge } from "@/components/categories/CategoryBadge";
import { ComponentActions } from "@/components/components/ComponentActions";
import { StockBadge } from "@/components/components/StockBadge";
import { ROUTES } from "@/constants/routes";
import type { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";

export const componentColumns: ColumnDef<ComponentRow>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const { id, name, model } = row.original;

      return (
        <div className="flex flex-col">
          <Link
            className="self-start hover:underline"
            href={ROUTES.component(id)}
          >
            {name}
          </Link>
          {model && (
            <span className="text-muted-foreground text-xs">{model}</span>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "manufacturer",
    header: "Manufacturer",
    cell: ({ row }) => {
      const { manufacturer } = row.original;

      return manufacturer ?? "";
    },
  },
  {
    id: "category",
    header: "Category",
    accessorFn: (component) => component.category?.name ?? "",
    cell: ({ row }) => {
      return <CategoryBadge category={row.original.category} />;
    },
  },
  {
    accessorKey: "quantity",
    header: "Quantity",
    cell: ({ row }) => {
      const { quantity, minimumQuantity } = row.original;

      return (
        <span className="inline-flex items-center gap-2">
          {quantity > 0 && <span className="tabular-nums">{quantity}</span>}
          <StockBadge minimumQuantity={minimumQuantity} quantity={quantity} />
        </span>
      );
    },
  },
  {
    id: "actions",
    header: () => null,
    size: 50,
    cell: ({ row }) => {
      const component = row.original;

      return <ComponentActions component={component} />;
    },
  },
];
