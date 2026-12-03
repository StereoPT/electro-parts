import { cn } from "cn";
import type { ReactNode } from "react";

type DetailProps = {
  label: string;
  className?: string;
  children: ReactNode;
};

export const Detail = ({ label, className, children }: DetailProps) => (
  <div className={cn("flex flex-col gap-0.5", className)}>
    <dt className="text-muted-foreground text-xs uppercase tracking-wide">
      {label}
    </dt>
    <dd className="text-sm">{children}</dd>
  </div>
);
