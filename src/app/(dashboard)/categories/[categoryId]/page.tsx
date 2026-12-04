import { CategoryDetails } from "@/components/categories/CategoryDetails";
import { CategoryDetailsActions } from "@/components/categories/CategoryDetailsActions";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  getCategoryComponentsOptions,
  getCategoryOptions,
} from "@/lib/queryOptions/categories";
import {
  dehydrate,
  HydrationBoundary,
  noop,
  QueryClient,
} from "@tanstack/react-query";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type CategoryPageProps = PageProps<"/categories/[categoryId]">;

const CategoryPage = async ({ params }: CategoryPageProps) => {
  const { categoryId } = await params;
  const queryClient = new QueryClient();

  const [category] = await Promise.all([
    queryClient.query(getCategoryOptions(categoryId)).catch(noop),
    queryClient.query(getCategoryComponentsOptions(categoryId)).catch(noop),
  ]);

  if (category === null) {
    notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PageHeader
        actions={<CategoryDetailsActions categoryId={categoryId} />}
        title="Category"
      />
      <div className="flex flex-1 flex-col p-4">
        <CategoryDetails categoryId={categoryId} />
      </div>
    </HydrationBoundary>
  );
};

export default CategoryPage;
