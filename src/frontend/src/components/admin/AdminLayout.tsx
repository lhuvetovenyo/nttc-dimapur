import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  BookOpen,
  Calendar,
  ChevronRight,
  FileText,
  GalleryHorizontal,
  Image,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Newspaper,
  Palette,
  Phone,
  Shield,
  Users,
} from "lucide-react";
import { useState } from "react";

export type AdminTab =
  | "dashboard"
  | "hero"
  | "about"
  | "programs"
  | "news"
  | "events"
  | "staff"
  | "gallery"
  | "contact"
  | "submissions"
  | "appearance";

const navItems: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "hero", label: "Hero Section", icon: Image },
  { id: "about", label: "About Content", icon: FileText },
  { id: "programs", label: "Programs", icon: BookOpen },
  { id: "news", label: "News", icon: Newspaper },
  { id: "events", label: "Events", icon: Calendar },
  { id: "staff", label: "Staff", icon: Users },
  { id: "gallery", label: "Gallery", icon: GalleryHorizontal },
  { id: "contact", label: "Contact Info", icon: Phone },
  { id: "submissions", label: "Submissions", icon: Inbox },
  { id: "appearance", label: "Appearance", icon: Palette },
];

interface AdminLayoutProps {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  children: React.ReactNode;
}

export function AdminLayout({
  activeTab,
  onTabChange,
  children,
}: AdminLayoutProps) {
  const { clear } = useInternetIdentity();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-border flex flex-col transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div
          className="h-[72px] flex items-center gap-3 px-6 border-b border-border"
          style={{ background: "#0E2A43" }}
        >
          <div className="w-9 h-9 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center">
            <Shield className="w-4 h-4 text-gold" />
          </div>
          <div>
            <p className="text-white font-bold text-sm">NTTC</p>
            <p className="text-gold text-xs tracking-widest">ADMIN</p>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 overflow-y-auto">
          <p className="text-muted-foreground text-xs font-semibold tracking-widest uppercase px-3 mb-3">
            Content
          </p>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              type="button"
              key={id}
              onClick={() => {
                onTabChange(id);
                setSidebarOpen(false);
              }}
              data-ocid={`admin.${id}.tab`}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all mb-0.5",
                activeTab === id
                  ? "bg-navy text-white"
                  : "text-foreground hover:bg-secondary",
              )}
            >
              <Icon
                className={cn(
                  "w-4 h-4",
                  activeTab === id ? "text-gold" : "text-muted-foreground",
                )}
              />
              {label}
              {activeTab === id && (
                <ChevronRight className="w-3.5 h-3.5 ml-auto text-gold" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <a
            href="/"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground px-3 py-2 rounded-lg hover:bg-secondary transition-colors mb-1"
          >
            View Public Site
          </a>
          <Button
            variant="outline"
            size="sm"
            onClick={clear}
            data-ocid="admin.logout.button"
            className="w-full flex items-center gap-2 text-destructive border-destructive/30 hover:bg-destructive/5"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </Button>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/40 lg:hidden cursor-default"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header className="h-[72px] border-b border-border bg-white flex items-center px-6 gap-4">
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg hover:bg-secondary"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="font-bold text-navy capitalize">
              {activeTab.replace(/-/g, " ")}
            </h1>
            <p className="text-muted-foreground text-xs">
              Admin Panel — NTTC Dimapur
            </p>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
