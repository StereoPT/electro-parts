import { getCategoryComponentsOptions } from "@/lib/queryOptions/categories";
import { useQuery } from "@tanstack/react-query";

export const useCategoryComponents = (categoryId: string) => {
  return useQuery(getCategoryComponentsOptions(categoryId));
};
