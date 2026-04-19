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
import { Loader2, MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Event } from "../../backend.d";
import {
  useAllEvents,
  useCreateEvent,
  useDeleteEvent,
  useUpdateEvent,
} from "../../hooks/useQueries";

const empty: Event = {
  id: "",
  title: "",
  description: "",
  location: "",
  published: false,
  timestamp: BigInt(Date.now()),
};

function tsToDateInput(ts: bigint) {
  return new Date(Number(ts)).toISOString().slice(0, 16);
}

export function EventsTab() {
  const { data: events, isLoading } = useAllEvents();
  const create = useCreateEvent();
  const update = useUpdateEvent();
  const del = useDeleteEvent();
  const [dialog, setDialog] = useState<{
    open: boolean;
    mode: "create" | "edit";
    id?: string;
    form: Event;
  }>({ open: false, mode: "create", form: empty });

  const openCreate = () =>
    setDialog({
      open: true,
      mode: "create",
      form: { ...empty, timestamp: BigInt(Date.now()) },
    });
  const openEdit = (e: Event) =>
    setDialog({ open: true, mode: "edit", id: e.id, form: { ...e } });
  const closeDialog = () => setDialog((d) => ({ ...d, open: false }));

  const handleSave = () => {
    const { mode, id, form } = dialog;
    if (mode === "create") {
      create.mutate(form, {
        onSuccess: () => {
          toast.success("Event created!");
          closeDialog();
        },
        onError: (e) => toast.error(e.message),
      });
    } else if (id) {
      update.mutate(
        { id, data: form },
        {
          onSuccess: () => {
            toast.success("Event updated!");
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
        data-ocid="events.loading_state"
      >
        <Loader2 className="animate-spin w-4 h-4" /> Loading...
      </div>
    );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-navy text-lg">Events</h2>
        <Button
          data-ocid="events.open_modal_button"
          onClick={openCreate}
          className="bg-navy text-white hover:bg-navy-dark flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Event
        </Button>
      </div>

      <div className="space-y-3">
        {events?.map((ev, i) => (
          <div
            key={ev.id}
            className="bg-white rounded-xl border border-border p-5 flex items-start gap-4"
            data-ocid={`events.item.${i + 1}`}
          >
            <div className="w-14 h-14 rounded-xl bg-navy flex flex-col items-center justify-center flex-shrink-0">
              <span className="text-gold text-xs font-bold">
                {new Date(Number(ev.timestamp))
                  .toLocaleString("en-US", { month: "short" })
                  .toUpperCase()}
              </span>
              <span className="text-white text-xl font-bold leading-none">
                {new Date(Number(ev.timestamp)).getDate()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-navy text-sm truncate">
                  {ev.title}
                </h3>
                <Badge
                  variant={ev.published ? "default" : "secondary"}
                  className={ev.published ? "bg-green-500" : ""}
                >
                  {ev.published ? "Published" : "Draft"}
                </Badge>
              </div>
              <p className="text-muted-foreground text-xs line-clamp-1 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {ev.location}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                data-ocid={`events.edit_button.${i + 1}`}
                onClick={() => openEdit(ev)}
              >
                <Pencil className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                data-ocid={`events.delete_button.${i + 1}`}
                onClick={() =>
                  del.mutate(ev.id, {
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
        {(!events || events.length === 0) && (
          <div
            className="text-center py-12 text-muted-foreground"
            data-ocid="events.empty_state"
          >
            No events yet.
          </div>
        )}
      </div>

      <Dialog open={dialog.open} onOpenChange={(v) => !v && closeDialog()}>
        <DialogContent data-ocid="events.dialog">
          <DialogHeader>
            <DialogTitle>
              {dialog.mode === "create" ? "Add Event" : "Edit Event"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Title</Label>
              <Input
                data-ocid="events.input"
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
                data-ocid="events.textarea"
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
              <Label>Location</Label>
              <Input
                data-ocid="events.input"
                value={dialog.form.location}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: { ...d.form, location: e.target.value },
                  }))
                }
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Date & Time</Label>
              <Input
                data-ocid="events.input"
                type="datetime-local"
                value={tsToDateInput(dialog.form.timestamp)}
                onChange={(e) =>
                  setDialog((d) => ({
                    ...d,
                    form: {
                      ...d.form,
                      timestamp: BigInt(new Date(e.target.value).getTime()),
                    },
                  }))
                }
                className="mt-1.5"
              />
            </div>
            <div className="flex items-center gap-3">
              <Switch
                data-ocid="events.switch"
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
              data-ocid="events.cancel_button"
              onClick={closeDialog}
            >
              Cancel
            </Button>
            <Button
              data-ocid="events.confirm_button"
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
