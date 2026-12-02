"use client";

import { RecordAdjustmentDialog } from "@/components/adjustments/dialogs/RecordAdjustmentDialog";
import { EditComponentDialog } from "@/components/components/dialogs/EditComponentDialog";
import { DeleteDialog } from "@/components/layout/DeleteDialog";
import { Button } from "@/components/ui/button";
import type { Component } from "@/generated/prisma/client";
import { useDeleteComponent } from "@/hooks/components/useDeleteComponent";
import { Edit, PackagePlus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

type ComponentDetailsActionsProps = {
  component: Component;
};

export const ComponentDetailsActions = ({
  component,
}: ComponentDetailsActionsProps) => {
  const router = useRouter();
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showAdjustDialog, setShowAdjustDialog] = useState(false);

  const { mutateAsync, isPending } = useDeleteComponent(component.id);

  const onDelete = useCallback(async () => {
    await mutateAsync();
    router.push("/components");
  }, [mutateAsync, router]);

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
          componentId={component.id}
          onOpenChange={setShowEditDialog}
          open={showEditDialog}
        />
      )}

      {showAdjustDialog && (
        <RecordAdjustmentDialog
          componentId={component.id}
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
