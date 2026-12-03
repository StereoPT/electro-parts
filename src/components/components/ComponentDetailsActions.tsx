"use client";

import { RecordAdjustmentDialog } from "@/components/adjustments/dialogs/RecordAdjustmentDialog";
import { EditComponentDialog } from "@/components/components/dialogs/EditComponentDialog";
import { DeleteDialog } from "@/components/layout/DeleteDialog";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useComponent } from "@/hooks/components/useComponent";
import { useDeleteComponent } from "@/hooks/components/useDeleteComponent";
import { Edit, PackagePlus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

type ComponentDetailsActionsProps = {
  componentId: string;
};

export const ComponentDetailsActions = ({
  componentId,
}: ComponentDetailsActionsProps) => {
  const router = useRouter();
  const { data: component } = useComponent(componentId);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showAdjustDialog, setShowAdjustDialog] = useState(false);

  const { mutateAsync, isPending } = useDeleteComponent(componentId);

  const onDelete = useCallback(async () => {
    await mutateAsync();
    router.push(ROUTES.components);
  }, [mutateAsync, router]);

  if (!component) return null;

  return (
    <>
      {showDeleteAlert && (
        <DeleteDialog
          description={
            <span>
              This will permanently delete <b>{component.name}</b> and its
              adjustment history.
              <br />
              This action cannot be undone.
            </span>
          }
          isPending={isPending}
          onDelete={onDelete}
          onOpenChange={setShowDeleteAlert}
          open={showDeleteAlert}
        />
      )}

      {showEditDialog && (
        <EditComponentDialog
          componentId={componentId}
          onOpenChange={setShowEditDialog}
          open={showEditDialog}
        />
      )}

      {showAdjustDialog && (
        <RecordAdjustmentDialog
          componentId={componentId}
          componentName={component.name}
          onOpenChange={setShowAdjustDialog}
          open={showAdjustDialog}
          quantity={component.quantity}
        />
      )}

      <Button onClick={() => setShowAdjustDialog(true)} variant="outline">
        <PackagePlus />
        Adjust
      </Button>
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
