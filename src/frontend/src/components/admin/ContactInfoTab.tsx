import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { ContactInfo } from "../../backend.d";
import {
  useAdminContactInfo,
  useUpdateContactInfo,
} from "../../hooks/useQueries";

export function ContactInfoTab() {
  const { data, isLoading } = useAdminContactInfo();
  const { mutate, isPending } = useUpdateContactInfo();
  const [form, setForm] = useState<ContactInfo>({
    address: "",
    phone: "",
    email: "",
    mapEmbedUrl: "",
  });

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => toast.success("Contact info updated!"),
      onError: (err) => toast.error(err.message),
    });
  };

  if (isLoading)
    return (
      <div
        className="flex items-center gap-2 text-muted-foreground"
        data-ocid="contact.loading_state"
      >
        <Loader2 className="animate-spin w-4 h-4" /> Loading...
      </div>
    );

  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-xl border border-border p-6">
        <h2 className="font-bold text-navy text-lg mb-5">
          Edit Contact Information
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Address</Label>
            <Input
              data-ocid="contact.address.input"
              value={form.address}
              onChange={(e) =>
                setForm((p) => ({ ...p, address: e.target.value }))
              }
              className="mt-1.5"
            />
          </div>
          <div>
            <Label>Phone Number</Label>
            <Input
              data-ocid="contact.phone.input"
              value={form.phone}
              onChange={(e) =>
                setForm((p) => ({ ...p, phone: e.target.value }))
              }
              className="mt-1.5"
            />
          </div>
          <div>
            <Label>Email Address</Label>
            <Input
              data-ocid="contact.email.input"
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm((p) => ({ ...p, email: e.target.value }))
              }
              className="mt-1.5"
            />
          </div>
          <div>
            <Label>Google Maps Embed URL</Label>
            <Input
              data-ocid="contact.map.input"
              value={form.mapEmbedUrl}
              onChange={(e) =>
                setForm((p) => ({ ...p, mapEmbedUrl: e.target.value }))
              }
              placeholder="https://www.google.com/maps/embed?..."
              className="mt-1.5"
            />
            <p className="text-muted-foreground text-xs mt-1">
              Get this from Google Maps &rarr; Share &rarr; Embed a map &rarr;
              Copy URL only
            </p>
          </div>
          <Button
            type="submit"
            data-ocid="contact.save_button"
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
