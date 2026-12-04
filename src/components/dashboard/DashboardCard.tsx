import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

type DashboardCardProps = {
  title: string;
  value: number | string;
  href: string;
  icon: LucideIcon;
};

export const DashboardCard = ({
  title,
  value,
  href,
  icon: Icon,
}: DashboardCardProps) => (
  <Link
    className="rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    href={href}
  >
    <Card className="transition-colors hover:bg-muted/50">
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-3xl tabular-nums">{value}</CardTitle>
        <CardAction>
          <Icon className="size-5 text-muted-foreground" />
        </CardAction>
      </CardHeader>
    </Card>
  </Link>
);
