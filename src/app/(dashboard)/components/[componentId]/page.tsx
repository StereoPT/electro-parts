import { ComponentDetails } from "@/components/components/ComponentDetails";
import { ComponentDetailsActions } from "@/components/components/ComponentDetailsActions";
import { PageHeader } from "@/components/layout/PageHeader";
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

type ComponentPageProps = PageProps<"/components/[componentId]">;

const ComponentPage = async ({ params }: ComponentPageProps) => {
  const { componentId } = await params;
  const queryClient = new QueryClient();

  const [component] = await Promise.all([
    queryClient.query(getComponentOptions(componentId)).catch(noop),
    queryClient.query(getComponentAdjustmentsOptions(componentId)).catch(noop),
  ]);

  if (component === null) {
    notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PageHeader
        actions={<ComponentDetailsActions componentId={componentId} />}
        title="Component"
      />
      <div className="flex flex-1 flex-col p-4">
        <ComponentDetails componentId={componentId} />
      </div>
    </HydrationBoundary>
  );
};

export default ComponentPage;
