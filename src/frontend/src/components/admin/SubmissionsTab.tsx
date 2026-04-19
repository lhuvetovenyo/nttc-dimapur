import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Mail, MailOpen, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  useAllContactSubmissions,
  useDeleteContactSubmission,
  useMarkContactRead,
} from "../../hooks/useQueries";

export function SubmissionsTab() {
  const { data: submissions, isLoading } = useAllContactSubmissions();
  const markRead = useMarkContactRead();
  const del = useDeleteContactSubmission();

  if (isLoading)
    return (
      <div
        className="flex items-center gap-2 text-muted-foreground"
        data-ocid="submissions.loading_state"
      >
        <Loader2 className="animate-spin w-4 h-4" /> Loading...
      </div>
    );

  const sorted = [...(submissions || [])].sort(
    (a, b) => Number(b.timestamp) - Number(a.timestamp),
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-navy text-lg">Contact Submissions</h2>
        <span className="text-muted-foreground text-sm">
          {sorted.filter((s) => !s.read).length} unread
        </span>
      </div>

      <div className="space-y-3">
        {sorted.map((sub, i) => (
          <div
            key={sub.id}
            className={`bg-white rounded-xl border p-5 ${sub.read ? "border-border" : "border-gold/50 bg-gold/5"}`}
            data-ocid={`submissions.item.${i + 1}`}
          >
            <div className="flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-navy text-sm">
                    {sub.name}
                  </span>
                  {!sub.read && (
                    <Badge className="bg-gold text-navy text-xs">New</Badge>
                  )}
                </div>
                <a
                  href={`mailto:${sub.email}`}
                  className="text-gold text-xs hover:underline"
                >
                  {sub.email}
                </a>
                <p className="text-foreground text-sm mt-2 leading-relaxed">
                  {sub.message}
                </p>
                <p className="text-muted-foreground text-xs mt-2">
                  {new Date(Number(sub.timestamp)).toLocaleString()}
                </p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                {!sub.read && (
                  <Button
                    variant="outline"
                    size="sm"
                    data-ocid={`submissions.edit_button.${i + 1}`}
                    onClick={() =>
                      markRead.mutate(sub.id, {
                        onSuccess: () => toast.success("Marked as read"),
                        onError: (e) => toast.error(e.message),
                      })
                    }
                    className="flex items-center gap-1"
                  >
                    <MailOpen className="w-3.5 h-3.5" /> Mark Read
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  data-ocid={`submissions.delete_button.${i + 1}`}
                  onClick={() =>
                    del.mutate(sub.id, {
                      onSuccess: () => toast.success("Deleted"),
                      onError: (e) => toast.error(e.message),
                    })
                  }
                  className="text-destructive border-destructive/30 hover:bg-destructive/5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>
        ))}
        {sorted.length === 0 && (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="submissions.empty_state"
          >
            <Mail className="w-12 h-12 mx-auto mb-3 text-muted-foreground/30" />
            <p>No contact submissions yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
