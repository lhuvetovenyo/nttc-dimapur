import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Program } from "../../backend.d";
import {
  useAllPrograms,
  useCreateProgram,
  useDeleteProgram,
  useUpdateProgram,
} from "../../hooks/useQueries";

const empty: Program = {
  title: "",
  description: "",
  iconName: "book",
  order: BigInt(0),
};

export function ProgramsTab() {
  const { data: programs, isLoading } = useAllPrograms();
  const create = useCreateProgram();
  const update = useUpdateProgram();
  const del = useDeleteProgram();
  const [dialog, setDialog] = useState<{
    open: boolean;
    mode: "create" | "edit";
    id?: string;
    form: Program;
  }>({ open: false, mode: "create", form: empty });

  const openCreate = () =>
    setDialog({ open: true, mode: "create", form: { ...empty } });
  const openEdit = (p: Program, id: string) =>
    setDialog({ open: true, mode: "edit", id, form: { ...p } });
  const closeDialog = () => setDialog((d) => ({ ...d, open: false }));

  const handleSave = () => {
    const { mode, id, form } = dialog;
    if (mode === "create") {
      create.mutate(form, {
        onSuccess: () => {
          toast.success("Program created!");
          closeDialog();
        },
        onError: (e) => toast.error(e.message),
      });
    } else if (id) {
      update.mutate(
        { id, data: form },
        {
          onSuccess: () => {
            toast.success("Program updated!");
            closeDialog();
          },
          onError: (e) => toast.error(e.message),
        },
      );
    }
  };

  const handleDelete = (id: string) =>
    del.mutate(id, {
      onSuccess: () => toast.success("Program deleted"),
      onError: (e) => toast.error(e.message),
    });

  if (isLoading)
    return (
      <div
        className="flex items-center gap-2 text-muted-foreground"
        data-ocid="programs.loading_state"
      >
        <Loader2 className="animate-spin w-4 h-4" /> Loading...
      </div>
    );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-navy text-lg">Programs & Services</h2>
        <Button
          data-ocid="programs.open_modal_button"
          onClick={openCreate}
          className="bg-navy text-white hover:bg-navy-dark flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Program
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {programs?.map((p, i) => (
          <div
            key={p.title || `prog-${i}`}
            className="bg-white rounded-xl border border-border p-5"
            data-ocid={`programs.item.${i + 1}`}
          >
            <h3 className="font-bold text-navy mb-1">{p.title}</h3>
            <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
              {p.description}
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                data-ocid={`programs.edit_button.${i + 1}`}
                onClick={() => openEdit(p, String(i))}
                className="flex items-center gap-1"
              >
                <Pencil className="w-3.5 h-3.5" /> Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                data-ocid={`programs.delete_button.${i + 1}`}
                onClick={() => handleDelete(String(i))}
                className="text-destructive border-destructive/30 hover:bg-destructive/5 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </Button>
            </div>
          </div>
        ))}
        {(!programs || programs.length === 0) && (
          <div
            className="col-span-3 text-center py-12 text-muted-foreground"
            data-ocid="programs.empty_state"
          >
            No programs yet. Add your first one!
          </div>
        )}
      </div>

      <Dialog open={dialog.open} onOpenChange={(v) => !v && closeDialog()}>
        <DialogContent data-ocid="programs.dialog">
          <DialogHeader>
            <DialogTitle>
              {dialog.mode === "create" ? "Add Program" : "Edit Program"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Title</Label>
              <Input
                data-ocid="programs.input"
                value={dialog.form.title}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, title: e.target.value },
                  }))
                }
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                data-ocid="programs.textarea"
                value={dialog.form.description}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, description: e.target.value },
                  }))
                }
                rows={3}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Icon Name</Label>
              <Input
                data-ocid="programs.input"
                value={dialog.form.iconName}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, iconName: e.target.value },
                  }))
                }
                placeholder="book, flask, monitor, globe..."
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Order</Label>
              <Input
                data-ocid="programs.input"
                type="number"
                value={Number(dialog.form.order)}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, order: BigInt(e.target.value || 0) },
                  }))
                }
                className="mt-1.5"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              data-ocid="programs.cancel_button"
              onClick={closeDialog}
            >
              Cancel
            </Button>
            <Button
              data-ocid="programs.confirm_button"
              onClick={handleSave}
              disabled={create.isPending || update.isPending}
              className="bg-navy text-white hover:bg-navy-dark"
            >
              {create.isPending || update.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Save"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
