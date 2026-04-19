import { Badge } from "@/components/ui/badge";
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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { News } from "../../backend.d";
import {
  useAllNews,
  useCreateNews,
  useDeleteNews,
  useUpdateNews,
} from "../../hooks/useQueries";

const empty: News = {
  id: "",
  title: "",
  summary: "",
  content: "",
  imageUrl: "",
  published: false,
  timestamp: BigInt(Date.now()),
};

export function NewsTab() {
  const { data: news, isLoading } = useAllNews();
  const create = useCreateNews();
  const update = useUpdateNews();
  const del = useDeleteNews();
  const [dialog, setDialog] = useState<{
    open: boolean;
    mode: "create" | "edit";
    id?: string;
    form: News;
  }>({ open: false, mode: "create", form: empty });

  const openCreate = () =>
    setDialog({
      open: true,
      mode: "create",
      form: { ...empty, timestamp: BigInt(Date.now()) },
    });
  const openEdit = (n: News) =>
    setDialog({ open: true, mode: "edit", id: n.id, form: { ...n } });
  const closeDialog = () => setDialog((d) => ({ ...d, open: false }));

  const handleSave = () => {
    const { mode, id, form } = dialog;
    if (mode === "create") {
      create.mutate(form, {
        onSuccess: () => {
          toast.success("News created!");
          closeDialog();
        },
        onError: (e) => toast.error(e.message),
      });
    } else if (id) {
      update.mutate(
        { id, data: form },
        {
          onSuccess: () => {
            toast.success("News updated!");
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
        data-ocid="news.loading_state"
      >
        <Loader2 className="animate-spin w-4 h-4" /> Loading...
      </div>
    );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-navy text-lg">News Articles</h2>
        <Button
          data-ocid="news.open_modal_button"
          onClick={openCreate}
          className="bg-navy text-white hover:bg-navy-dark flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Article
        </Button>
      </div>

      <div className="space-y-3">
        {news?.map((n, i) => (
          <div
            key={n.id}
            className="bg-white rounded-xl border border-border p-5 flex items-start gap-4"
            data-ocid={`news.item.${i + 1}`}
          >
            {n.imageUrl && (
              <img
                src={n.imageUrl}
                alt={n.title}
                className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
              />
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-navy text-sm truncate">
                  {n.title}
                </h3>
                <Badge
                  variant={n.published ? "default" : "secondary"}
                  className={n.published ? "bg-green-500" : ""}
                >
                  {n.published ? "Published" : "Draft"}
                </Badge>
              </div>
              <p className="text-muted-foreground text-xs line-clamp-2">
                {n.summary}
              </p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <Button
                variant="outline"
                size="sm"
                data-ocid={`news.edit_button.${i + 1}`}
                onClick={() => openEdit(n)}
              >
                <Pencil className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                data-ocid={`news.delete_button.${i + 1}`}
                onClick={() =>
                  del.mutate(n.id, {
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
        {(!news || news.length === 0) && (
          <div
            className="text-center py-12 text-muted-foreground"
            data-ocid="news.empty_state"
          >
            No articles yet.
          </div>
        )}
      </div>

      <Dialog open={dialog.open} onOpenChange={(v) => !v && closeDialog()}>
        <DialogContent className="max-w-lg" data-ocid="news.dialog">
          <DialogHeader>
            <DialogTitle>
              {dialog.mode === "create" ? "Add Article" : "Edit Article"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2 max-h-[60vh] overflow-y-auto pr-1">
            <div>
              <Label>Title</Label>
              <Input
                data-ocid="news.input"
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
              <Label>Summary</Label>
              <Textarea
                data-ocid="news.textarea"
                value={dialog.form.summary}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, summary: e.target.value },
                  }))
                }
                rows={2}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Content</Label>
              <Textarea
                data-ocid="news.textarea"
                value={dialog.form.content}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, content: e.target.value },
                  }))
                }
                rows={4}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Image URL</Label>
              <Input
                data-ocid="news.input"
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
            <div className="flex items-center gap-3">
              <Switch
                data-ocid="news.switch"
                checked={dialog.form.published}
                onCheckedChange={(v) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, published: v },
                  }))
                }
              />
              <Label>Published</Label>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              data-ocid="news.cancel_button"
              onClick={closeDialog}
            >
              Cancel
            </Button>
            <Button
              data-ocid="news.confirm_button"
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
