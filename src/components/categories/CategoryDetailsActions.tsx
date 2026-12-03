"use client";

import { EditCategoryDialog } from "@/components/categories/dialogs/EditCategoryDialog";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { useState } from "react";

type CategoryDetailsActionsProps = {
  categoryId: string;
};

export const CategoryDetailsActions = ({
  categoryId,
}: CategoryDetailsActionsProps) => {
  const [showEditDialog, setShowEditDialog] = useState(false);

  return (
    <>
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
    </>
  );
};
