import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import type { Staff } from "../../backend.d";
import {
  useAllStaff,
  useCreateStaff,
  useDeleteStaff,
  useUpdateStaff,
} from "../../hooks/useQueries";

const empty: Staff = {
  name: "",
  role: "",
  department: "",
  bio: "",
  photoUrl: "",
  order: BigInt(0),
};

export function StaffTab() {
  const { data: staff, isLoading } = useAllStaff();
  const create = useCreateStaff();
  const update = useUpdateStaff();
  const del = useDeleteStaff();
  const [dialog, setDialog] = useState<{
    open: boolean;
    mode: "create" | "edit";
    id?: string;
    form: Staff;
  }>({ open: false, mode: "create", form: empty });

  const openCreate = () =>
    setDialog({ open: true, mode: "create", form: { ...empty } });
  const openEdit = (s: Staff, id: string) =>
    setDialog({ open: true, mode: "edit", id, form: { ...s } });
  const closeDialog = () => setDialog((d) => ({ ...d, open: false }));

  const handleSave = () => {
    const { mode, id, form } = dialog;
    if (mode === "create") {
      create.mutate(form, {
        onSuccess: () => {
          toast.success("Staff member added!");
          closeDialog();
        },
        onError: (e) => toast.error(e.message),
      });
    } else if (id) {
      update.mutate(
        { id, data: form },
        {
          onSuccess: () => {
            toast.success("Staff updated!");
            closeDialog();
          },
          onError: (e) => toast.error(e.message),
        },
      );
    }
  };

  if (isLoading)
    return (
      <div
        className="flex items-center gap-2 text-muted-foreground"
        data-ocid="staff.loading_state"
      >
        <Loader2 className="animate-spin w-4 h-4" /> Loading...
      </div>
    );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-navy text-lg">Staff Members</h2>
        <Button
          data-ocid="staff.open_modal_button"
          onClick={openCreate}
          className="bg-navy text-white hover:bg-navy-dark flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Staff
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {staff?.map((s, i) => (
          <div
            key={s.name || `staff-${i}`}
            className="bg-white rounded-xl border border-border p-5 flex items-center gap-4"
            data-ocid={`staff.item.${i + 1}`}
          >
            <Avatar className="w-14 h-14">
              <AvatarImage src={s.photoUrl} alt={s.name} />
              <AvatarFallback className="bg-navy text-white font-bold">
                {s.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-navy text-sm">{s.name}</h3>
              <p className="text-gold text-xs font-semibold">{s.role}</p>
              <p className="text-muted-foreground text-xs">{s.department}</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                data-ocid={`staff.edit_button.${i + 1}`}
                onClick={() => openEdit(s, String(i))}
              >
                <Pencil className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                data-ocid={`staff.delete_button.${i + 1}`}
                onClick={() =>
                  del.mutate(String(i), {
                    onSuccess: () => toast.success("Deleted"),
                    onError: (e) => toast.error(e.message),
                  })
                }
                className="text-destructive border-destructive/30"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        ))}
        {(!staff || staff.length === 0) && (
          <div
            className="col-span-2 text-center py-12 text-muted-foreground"
            data-ocid="staff.empty_state"
          >
            No staff members yet.
          </div>
        )}
      </div>

      <Dialog open={dialog.open} onOpenChange={(v) => !v && closeDialog()}>
        <DialogContent data-ocid="staff.dialog">
          <DialogHeader>
            <DialogTitle>
              {dialog.mode === "create"
                ? "Add Staff Member"
                : "Edit Staff Member"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Full Name</Label>
              <Input
                data-ocid="staff.input"
                value={dialog.form.name}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, name: e.target.value },
                  }))
                }
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Role / Title</Label>
              <Input
                data-ocid="staff.input"
                value={dialog.form.role}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, role: e.target.value },
                  }))
                }
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Department</Label>
              <Input
                data-ocid="staff.input"
                value={dialog.form.department}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, department: e.target.value },
                  }))
                }
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Bio</Label>
              <Textarea
                data-ocid="staff.textarea"
                value={dialog.form.bio}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, bio: e.target.value },
                  }))
                }
                rows={3}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Photo URL</Label>
              <Input
                data-ocid="staff.input"
                value={dialog.form.photoUrl}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, photoUrl: e.target.value },
                  }))
                }
                placeholder="https://..."
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Display Order</Label>
              <Input
                data-ocid="staff.input"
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
              data-ocid="staff.cancel_button"
              onClick={closeDialog}
            >
              Cancel
            </Button>
            <Button
              data-ocid="staff.confirm_button"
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
