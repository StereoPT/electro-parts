import { ComponentDetails } from "@/components/components/ComponentDetails";
import { getComponentAdjustmentsOptions } from "@/lib/queryOptions/adjustments";
import { getComponentOptions } from "@/lib/queryOptions/components";
import {
  dehydrate,
  HydrationBoundary,
  noop,
  QueryClient,
} from "@tanstack/react-query";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

const ComponentPage = async ({
  params,
}: PageProps<"/components/[componentId]">) => {
  const { componentId } = await params;
  const queryClient = new QueryClient();

  const [component] = await Promise.all([
    queryClient.query(getComponentOptions(componentId)).catch(noop),
    queryClient.query(getComponentAdjustmentsOptions(componentId)).catch(noop),
  ]);

  // null means the id is unknown; a failed read (undefined) is left to the client.
  if (component === null) {
    notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ComponentDetails componentId={componentId} />
    </HydrationBoundary>
  );
};

export default ComponentPage;
