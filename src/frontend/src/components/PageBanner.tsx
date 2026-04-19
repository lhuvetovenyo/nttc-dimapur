import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageBanner({ title, breadcrumbs = [] }: PageBannerProps) {
  return (
    <div
      className="relative py-10 px-4"
      style={{
        background:
          "linear-gradient(135deg, #0f1e3d 0%, #162d55 60%, #1a3567 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <h1 className="text-white font-display font-bold text-2xl md:text-3xl mb-3 tracking-wide">
          {title}
        </h1>
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-xs text-white/60">
            <Link
              to="/"
              className="hover:text-gold transition-colors flex items-center gap-1"
            >
              <Home className="w-3 h-3" />
              Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label} className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3" />
                {crumb.href && i < breadcrumbs.length - 1 ? (
                  <Link
                    to={crumb.href as any}
                    className="hover:text-gold transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{
          background:
            "linear-gradient(90deg, #c9a227 0%, #f0c040 50%, #c9a227 100%)",
        }}
      />
    </div>
  );
}
