import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Check, Copy, Loader2, Shield } from "lucide-react";
import { useState } from "react";
import { AboutTab } from "../components/admin/AboutTab";
import { AdminLayout, type AdminTab } from "../components/admin/AdminLayout";
import { AppearanceTab } from "../components/admin/AppearanceTab";
import { ContactInfoTab } from "../components/admin/ContactInfoTab";
import { DashboardTab } from "../components/admin/DashboardTab";
import { EventsTab } from "../components/admin/EventsTab";
import { GalleryTab } from "../components/admin/GalleryTab";
import { HeroTab } from "../components/admin/HeroTab";
import { NewsTab } from "../components/admin/NewsTab";
import { ProgramsTab } from "../components/admin/ProgramsTab";
import { StaffTab } from "../components/admin/StaffTab";
import { SubmissionsTab } from "../components/admin/SubmissionsTab";
import { useIsAdmin } from "../hooks/useQueries";

function LoginRequired() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #0a1628, #0f2044)" }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4"
        data-ocid="admin.login.panel"
      >
        <img
          src="/assets/generated/nttc-logo-transparent.dim_200x200.png"
          alt="NTTC"
          className="w-16 h-16 object-contain mx-auto mb-4"
        />
        <h1 className="text-2xl font-bold text-navy mb-1 font-display">
          Admin Access
        </h1>
        <p className="text-muted-foreground text-sm mb-2 font-semibold">
          NTTC Dimapur
        </p>
        <p className="text-muted-foreground text-xs mb-6">
          Log in with your Internet Identity to access the admin panel.
        </p>
        <Button
          onClick={login}
          disabled={isLoggingIn}
          data-ocid="admin.login.button"
          className="w-full bg-navy hover:bg-navy-dark text-white font-semibold py-5 flex items-center justify-center gap-2"
        >
          {isLoggingIn ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Shield className="w-4 h-4" />
          )}
          {isLoggingIn ? "Logging in..." : "Log In"}
        </Button>
        <a
          href="/"
          className="block mt-4 text-sm text-muted-foreground hover:text-navy transition-colors"
        >
          ← Back to Website
        </a>
      </div>
    </div>
  );
}

function NotAdmin() {
  const { clear, identity } = useInternetIdentity();
  const [copied, setCopied] = useState(false);
  const principal = identity?.getPrincipal().toText() ?? "";

  const handleCopy = () => {
    navigator.clipboard.writeText(principal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #0a1628, #0f2044)" }}
    >
      <div className="bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4">
        <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-5">
          <Shield className="w-8 h-8 text-destructive" />
        </div>
        <h1 className="text-2xl font-bold text-navy mb-2 font-display">
          Access Denied
        </h1>
        <p className="text-muted-foreground text-sm mb-4">
          Your account does not have admin privileges for NTTC admin panel.
        </p>
        {principal && (
          <div className="mb-5 text-left">
            <p className="text-xs text-muted-foreground mb-1 font-semibold">
              Your Principal ID:
            </p>
            <div className="flex items-center gap-2 bg-gray-50 border rounded-lg p-2">
              <span className="text-xs font-mono text-navy break-all flex-1">
                {principal}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 p-1 hover:bg-gray-200 rounded transition-colors"
                title="Copy principal ID"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-500" />
                )}
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Copy this and share it with the site developer to get admin
              access.
            </p>
          </div>
        )}
        <Button onClick={clear} variant="outline" className="w-full">
          Log Out
        </Button>
        <a
          href="/"
          className="block mt-3 text-sm text-muted-foreground hover:text-navy"
        >
          ← Back to Website
        </a>
      </div>
    </div>
  );
}

export function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const { identity, isInitializing } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();

  if (isInitializing || adminLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #0a1628, #0f2044)" }}
        data-ocid="admin.loading_state"
      >
        <Loader2 className="w-8 h-8 text-gold animate-spin" />
      </div>
    );
  }

  if (!identity) return <LoginRequired />;
  if (!isAdmin) return <NotAdmin />;

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === "dashboard" && <DashboardTab />}
      {activeTab === "hero" && <HeroTab />}
      {activeTab === "about" && <AboutTab />}
      {activeTab === "programs" && <ProgramsTab />}
      {activeTab === "news" && <NewsTab />}
      {activeTab === "events" && <EventsTab />}
      {activeTab === "staff" && <StaffTab />}
      {activeTab === "gallery" && <GalleryTab />}
      {activeTab === "contact" && <ContactInfoTab />}
      {activeTab === "submissions" && <SubmissionsTab />}
      {activeTab === "appearance" && <AppearanceTab />}
    </AdminLayout>
  );
}
