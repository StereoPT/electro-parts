import { GetAdjustments } from "@/actions/adjustments/GetAdjustments";
import { GetComponentAdjustments } from "@/actions/adjustments/GetComponentAdjustments";
import { KEYS } from "@/constants/queryKeys";
import { queryOptions } from "@tanstack/react-query";

export const getAdjustmentsOptions = () => {
  return queryOptions({
    queryFn: () => GetAdjustments(),
    queryKey: KEYS.adjustments,
    throwOnError: true,
  });
};

export const getComponentAdjustmentsOptions = (componentId: string) => {
  return queryOptions({
    queryFn: () => GetComponentAdjustments(componentId),
    queryKey: KEYS.componentAdjustments(componentId),
    throwOnError: true,
  });
};
