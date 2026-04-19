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
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { GalleryImage } from "../../backend.d";
import {
  useAllGalleryImages,
  useCreateGalleryImage,
  useDeleteGalleryImage,
  useUpdateGalleryImage,
} from "../../hooks/useQueries";

const empty: GalleryImage = { imageUrl: "", caption: "", order: BigInt(0) };

export function GalleryTab() {
  const { data: images, isLoading } = useAllGalleryImages();
  const create = useCreateGalleryImage();
  const update = useUpdateGalleryImage();
  const del = useDeleteGalleryImage();
  const [dialog, setDialog] = useState<{
    open: boolean;
    mode: "create" | "edit";
    id?: string;
    form: GalleryImage;
  }>({ open: false, mode: "create", form: empty });

  const openCreate = () =>
    setDialog({ open: true, mode: "create", form: { ...empty } });
  const openEdit = (img: GalleryImage, id: string) =>
    setDialog({ open: true, mode: "edit", id, form: { ...img } });
  const closeDialog = () => setDialog((d) => ({ ...d, open: false }));

  const handleSave = () => {
    const { mode, id, form } = dialog;
    if (mode === "create") {
      create.mutate(form, {
        onSuccess: () => {
          toast.success("Image added!");
          closeDialog();
        },
        onError: (e) => toast.error(e.message),
      });
    } else if (id) {
      update.mutate(
        { id, data: form },
        {
          onSuccess: () => {
            toast.success("Image updated!");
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
        data-ocid="gallery.loading_state"
      >
        <Loader2 className="animate-spin w-4 h-4" /> Loading...
      </div>
    );

  const sorted = [...(images || [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-navy text-lg">Gallery Images</h2>
        <Button
          data-ocid="gallery.open_modal_button"
          onClick={openCreate}
          className="bg-navy text-white hover:bg-navy-dark flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Image
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {sorted.map((img, i) => (
          <div
            key={img.imageUrl || `gallery-${i}`}
            className="group relative bg-white rounded-xl border border-border overflow-hidden"
            data-ocid={`gallery.item.${i + 1}`}
          >
            <div className="aspect-[4/3]">
              <img
                src={img.imageUrl}
                alt={img.caption}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-2.5">
              <p className="text-xs text-muted-foreground truncate">
                {img.caption}
              </p>
            </div>
            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="outline"
                size="sm"
                data-ocid={`gallery.edit_button.${i + 1}`}
                onClick={() => openEdit(img, String(i))}
                className="w-7 h-7 p-0 bg-white"
              >
                <Pencil className="w-3 h-3" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                data-ocid={`gallery.delete_button.${i + 1}`}
                onClick={() =>
                  del.mutate(String(i), {
                    onSuccess: () => toast.success("Deleted"),
                    onError: (e) => toast.error(e.message),
                  })
                }
                className="w-7 h-7 p-0 bg-white text-destructive border-destructive/30"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
        ))}
        {sorted.length === 0 && (
          <div
            className="col-span-4 text-center py-12 text-muted-foreground"
            data-ocid="gallery.empty_state"
          >
            No images yet.
          </div>
        )}
      </div>

      <Dialog open={dialog.open} onOpenChange={(v) => !v && closeDialog()}>
        <DialogContent data-ocid="gallery.dialog">
          <DialogHeader>
            <DialogTitle>
              {dialog.mode === "create" ? "Add Image" : "Edit Image"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Image URL</Label>
              <Input
                data-ocid="gallery.input"
                value={dialog.form.imageUrl}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, imageUrl: e.target.value },
                  }))
                }
                placeholder="https://..."
                className="mt-1.5"
              />
            </div>
            {dialog.form.imageUrl && (
              <div className="rounded-lg overflow-hidden h-36 border border-border">
                <img
                  src={dialog.form.imageUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div>
              <Label>Caption</Label>
              <Input
                data-ocid="gallery.input"
                value={dialog.form.caption}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, caption: e.target.value },
                  }))
                }
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Order</Label>
              <Input
                data-ocid="gallery.input"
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
              data-ocid="gallery.cancel_button"
              onClick={closeDialog}
            >
              Cancel
            </Button>
            <Button
              data-ocid="gallery.confirm_button"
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
