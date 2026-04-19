import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { AboutContent } from "../../backend.d";
import { useAdminAboutContent, useUpdateAbout } from "../../hooks/useQueries";

export function AboutTab() {
  const { data, isLoading } = useAdminAboutContent();
  const { mutate, isPending } = useUpdateAbout();
  const [form, setForm] = useState<AboutContent>({
    mission: "",
    vision: "",
    history: "",
  });

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => toast.success("About content updated!"),
      onError: (err) => toast.error(err.message),
    });
  };

  if (isLoading)
    return (
      <div
        className="flex items-center gap-2 text-muted-foreground"
        data-ocid="about.loading_state"
      >
        <Loader2 className="animate-spin w-4 h-4" /> Loading...
      </div>
    );

  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-xl border border-border p-6">
        <h2 className="font-bold text-navy text-lg mb-5">Edit About Content</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {(["mission", "vision", "history"] as const).map((field) => (
            <div key={field}>
              <Label className="capitalize">{field}</Label>
              <Textarea
                data-ocid={`about.${field}.textarea`}
                value={form[field]}
                onChange={(e) =>
                  setForm((p) => ({ ...p, [field]: e.target.value }))
                }
                placeholder={`Enter ${field} text`}
                rows={4}
                className="mt-1.5"
              />
            </div>
          ))}
          <Button
            type="submit"
            data-ocid="about.save_button"
            disabled={isPending}
            className="bg-navy text-white hover:bg-navy-dark flex items-center gap-2"
          >
            {isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save Changes
          </Button>
        </form>
      </div>
    </div>
  );
}
