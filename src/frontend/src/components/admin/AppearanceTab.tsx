import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Loader2, Palette } from "lucide-react";
import { toast } from "sonner";
import { useSiteTheme, useUpdateSiteTheme } from "../../hooks/useQueries";

const THEME_LIST = [
  {
    id: "default",
    name: "Default Navy",
    description: "Classic navy blue with gold accents",
    swatches: ["#0E2A43", "#C9A84C", "#F8F9FA"],
  },
  {
    id: "dark",
    name: "Dark Mode",
    description: "Dark background with gold highlights",
    swatches: ["#1a1f2e", "#C9A84C", "#2a2f3e"],
  },
  {
    id: "ocean",
    name: "Ocean Blue",
    description: "Deep blue with cyan accents",
    swatches: ["#1a4a7a", "#2aa8c4", "#eef5fb"],
  },
  {
    id: "forest",
    name: "Forest Green",
    description: "Deep green with natural tones",
    swatches: ["#1a4a2e", "#4aaa6e", "#eef8f2"],
  },
  {
    id: "amber",
    name: "Warm Amber",
    description: "Warm brown with orange highlights",
    swatches: ["#5a3a1a", "#d4803a", "#fdf7ee"],
  },
  {
    id: "purple",
    name: "Royal Purple",
    description: "Deep purple with violet accents",
    swatches: ["#3a1a6a", "#8a4ad4", "#f5eeff"],
  },
  {
    id: "slate",
    name: "Slate Modern",
    description: "Neutral slate with blue undertones",
    swatches: ["#2a3050", "#5a6ad4", "#f4f5f9"],
  },
  {
    id: "red",
    name: "Classic Red",
    description: "Deep red with orange accents",
    swatches: ["#5a1a1a", "#d44a2a", "#fff5f3"],
  },
];

export function AppearanceTab() {
  const { data: currentTheme = "default" } = useSiteTheme();
  const updateTheme = useUpdateSiteTheme();

  const handleApply = (themeId: string) => {
    updateTheme.mutate(themeId, {
      onSuccess: () =>
        toast.success(
          `Theme "${THEME_LIST.find((t) => t.id === themeId)?.name}" applied successfully`,
        ),
      onError: () => toast.error("Failed to apply theme"),
    });
  };

  return (
    <div className="space-y-6" data-ocid="appearance.panel">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-navy/10 flex items-center justify-center">
            <Palette className="w-5 h-5 text-navy" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy">Site Appearance</h2>
            <p className="text-muted-foreground text-sm">
              Manage the look and feel of the NTTC website
            </p>
          </div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 text-sm text-blue-800">
          Choose a theme to change the entire site's appearance. The selected
          theme applies to all visitors instantly.
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-navy mb-4">Available Themes</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {THEME_LIST.map((theme) => {
            const isActive = currentTheme === theme.id;
            return (
              <Card
                key={theme.id}
                data-ocid={`appearance.${theme.id}.card`}
                className={`relative cursor-pointer transition-all hover:shadow-md ${
                  isActive
                    ? "ring-2 ring-navy shadow-md"
                    : "hover:ring-1 hover:ring-navy/30"
                }`}
              >
                {isActive && (
                  <div className="absolute top-2 right-2 z-10">
                    <div className="w-5 h-5 rounded-full bg-navy flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  </div>
                )}
                <CardHeader className="pb-2 pt-4 px-4">
                  <div className="flex gap-1.5 mb-2">
                    {theme.swatches.map((color) => (
                      <div
                        key={color}
                        className="w-6 h-6 rounded-full border border-white shadow-sm"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <CardTitle className="text-sm font-semibold text-navy leading-tight">
                    {theme.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-4 pb-4">
                  <p className="text-xs text-muted-foreground mb-3 leading-tight">
                    {theme.description}
                  </p>
                  {isActive ? (
                    <Badge className="w-full justify-center bg-navy/10 text-navy hover:bg-navy/10 text-xs">
                      <Check className="w-3 h-3 mr-1" /> Active
                    </Badge>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      data-ocid={`appearance.${theme.id}.button`}
                      className="w-full text-xs h-7 hover:bg-navy hover:text-white hover:border-navy transition-colors"
                      onClick={() => handleApply(theme.id)}
                      disabled={updateTheme.isPending}
                    >
                      {updateTheme.isPending &&
                      updateTheme.variables === theme.id ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        "Apply"
                      )}
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
