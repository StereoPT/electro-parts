import { Badge } from "@/components/ui/badge";

type CategoryBadgeProps = {
  category: { name: string } | null;
};

export const CategoryBadge = ({ category }: CategoryBadgeProps) => {
  if (!category) {
    return (
      <Badge className="text-muted-foreground" variant="secondary">
        Uncategorized
      </Badge>
    );
  }

  return <Badge variant="outline">{category.name}</Badge>;
};
