import { getComponentAdjustmentsOptions } from "@/lib/queryOptions/adjustments";
import { useQuery } from "@tanstack/react-query";

export const useComponentAdjustments = (componentId: string) => {
  return useQuery(getComponentAdjustmentsOptions(componentId));
};
