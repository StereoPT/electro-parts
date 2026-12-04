import { Dashboard } from "@/components/dashboard/Dashboard";
import { PageHeader } from "@/components/layout/PageHeader";
import { getCategoriesOptions } from "@/lib/queryOptions/categories";
import { getComponentsOptions } from "@/lib/queryOptions/components";
import {
  dehydrate,
  HydrationBoundary,
  noop,
  QueryClient,
} from "@tanstack/react-query";

export const dynamic = "force-dynamic";

const Home = async () => {
  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.query(getComponentsOptions()).catch(noop),
    queryClient.query(getCategoriesOptions()).catch(noop),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PageHeader title="Dashboard" />
      <div className="flex flex-1 flex-col p-4">
        <Dashboard />
      </div>
    </HydrationBoundary>
  );
};

export default Home;
