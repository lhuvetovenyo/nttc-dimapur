import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { HeroContent } from "../../backend.d";
import { useAdminHeroContent, useUpdateHero } from "../../hooks/useQueries";

export function HeroTab() {
  const { data, isLoading } = useAdminHeroContent();
  const { mutate, isPending } = useUpdateHero();
  const [form, setForm] = useState<HeroContent>({
    headline: "",
    tagline: "",
    ctaButtonText: "",
    backgroundImageUrl: "",
  });

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => toast.success("Hero section updated!"),
      onError: (err) => toast.error(err.message),
    });
  };

  if (isLoading)
    return (
      <div
        className="flex items-center gap-2 text-muted-foreground"
        data-ocid="hero.loading_state"
      >
        <Loader2 className="animate-spin w-4 h-4" /> Loading...
      </div>
    );

  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-xl border border-border p-6">
        <h2 className="font-bold text-navy text-lg mb-5">Edit Hero Section</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Headline</Label>
            <Input
              data-ocid="hero.input"
              value={form.headline}
              onChange={(e) =>
                setForm((p) => ({ ...p, headline: e.target.value }))
              }
              placeholder="Main headline text"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label>Tagline / Description</Label>
            <Textarea
              data-ocid="hero.textarea"
              value={form.tagline}
              onChange={(e) =>
                setForm((p) => ({ ...p, tagline: e.target.value }))
              }
              placeholder="Supporting description text"
              rows={3}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label>CTA Button Text</Label>
            <Input
              data-ocid="hero.input"
              value={form.ctaButtonText}
              onChange={(e) =>
                setForm((p) => ({ ...p, ctaButtonText: e.target.value }))
              }
              placeholder="e.g. JOIN OUR COMMUNITY"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label>Background Image URL</Label>
            <Input
              data-ocid="hero.input"
              value={form.backgroundImageUrl}
              onChange={(e) =>
                setForm((p) => ({ ...p, backgroundImageUrl: e.target.value }))
              }
              placeholder="https://..."
              className="mt-1.5"
            />
          </div>
          {form.backgroundImageUrl && (
            <div className="rounded-lg overflow-hidden h-40 border border-border">
              <img
                src={form.backgroundImageUrl}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <Button
            type="submit"
            data-ocid="hero.save_button"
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
