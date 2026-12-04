"use client";

import { EditCategoryDialog } from "@/components/categories/dialogs/EditCategoryDialog";
import { DeleteDialog } from "@/components/layout/DeleteDialog";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useCategory } from "@/hooks/categories/useCategory";
import { useCategoryComponents } from "@/hooks/categories/useCategoryComponents";
import { useDeleteCategory } from "@/hooks/categories/useDeleteCategory";
import { Edit, Info, Trash2, TriangleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

type CategoryDetailsActionsProps = {
  categoryId: string;
};

export const CategoryDetailsActions = ({
  categoryId,
}: CategoryDetailsActionsProps) => {
  const router = useRouter();
  const { data: category } = useCategory(categoryId);
  const { data: components } = useCategoryComponents(categoryId);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const { mutateAsync, isPending } = useDeleteCategory(categoryId);

  const onDelete = useCallback(async () => {
    await mutateAsync();
    router.push(ROUTES.categories);
  }, [mutateAsync, router]);

  if (!category) return null;

  const componentCount = components?.length ?? 0;
  const hasComponents = componentCount > 0;
  const impact = hasComponents
    ? `${componentCount} ${componentCount === 1 ? "component" : "components"} will become uncategorized.`
    : "No components use this category.";

  return (
    <>
      {showDeleteAlert && (
        <DeleteDialog
          description={
            <span>
              This will permanently delete <b>{category.name}</b>.
              <br />
              This action cannot be undone.
            </span>
          }
          isPending={isPending}
          onDelete={onDelete}
          onOpenChange={setShowDeleteAlert}
          open={showDeleteAlert}
        >
          <Alert variant={hasComponents ? "destructive" : "default"}>
            {hasComponents ? <TriangleAlert /> : <Info />}
            <AlertTitle>{impact}</AlertTitle>
          </Alert>
        </DeleteDialog>
      )}

      {showEditDialog && (
        <EditCategoryDialog
          categoryId={categoryId}
          onOpenChange={setShowEditDialog}
          open={showEditDialog}
        />
      )}

      <Button onClick={() => setShowEditDialog(true)} variant="outline">
        <Edit />
        Edit
      </Button>
      <Button onClick={() => setShowDeleteAlert(true)} variant="destructive">
        <Trash2 />
        Delete
      </Button>
    </>
  );
};
