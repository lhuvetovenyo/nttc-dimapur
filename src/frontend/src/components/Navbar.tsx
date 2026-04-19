import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SiFacebook, SiX, SiYoutube } from "react-icons/si";

const aboutDropdown = [
  { label: "About NTTC", href: "/about" },
  { label: "Governing Council", href: "/about/governing-council" },
  { label: "Objective", href: "/about/objective" },
  { label: "Modules of Facilities", href: "/about/modules-of-facilities" },
  { label: "Infrastructure & Resources", href: "/about/infrastructure" },
];

const programsDropdown = [
  { label: "Programs Overview", href: "/programs" },
  {
    label: "Diploma in Mechanical Engg.",
    href: "/programs/diploma-mechanical",
  },
  { label: "Diploma in CS & Engineering", href: "/programs/diploma-cs" },
  { label: "Diploma Vocational (D.Voc)", href: "/programs/diploma-vocational" },
  { label: "Short Term Courses", href: "/programs/short-term-courses" },
  { label: "PMKVY", href: "/programs/pmkvy" },
  { label: "DDU-GKY", href: "/programs/ddugky" },
  { label: "Skill Training", href: "/programs/skill-training" },
  { label: "Placement", href: "/programs/placement" },
];

const admissionDropdown = [
  { label: "Admission Info", href: "/admission" },
  { label: "Prospectus", href: "/admission/prospectus" },
  { label: "Application Forms", href: "/admission/application-forms" },
  { label: "Scholarship", href: "/admission/scholarship" },
  { label: "Hostel", href: "/admission/hostel" },
  { label: "Students Affairs & Awards", href: "/admission/students-affairs" },
  { label: "Map / Location", href: "/admission/map" },
];

const pressDropdown = [
  { label: "Press Release", href: "/notifications" },
  { label: "Advertisements", href: "/notifications#advertisements" },
  { label: "Tenders", href: "/press-release/tenders" },
];

const photosDropdown = [
  { label: "Photo Gallery", href: "/gallery" },
  { label: "Students' Activities", href: "/gallery#activities" },
];

interface NavItem {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about", dropdown: aboutDropdown },
  { label: "Programs", href: "/programs", dropdown: programsDropdown },
  { label: "Technology", href: "/technology" },
  { label: "Admission", href: "/admission", dropdown: admissionDropdown },
  { label: "Press Release", href: "/notifications", dropdown: pressDropdown },
  { label: "Photos", href: "/gallery", dropdown: photosDropdown },
  { label: "Contact Us", href: "/contact" },
  { label: "Accreditation", href: "/accreditation" },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/Nagaland-Tool-Room-Training-Centre-1107045646008412/",
    icon: SiFacebook,
    label: "Facebook",
  },
  {
    href: "https://twitter.com/nttcweb",
    icon: SiX,
    label: "Twitter / X",
  },
  {
    href: "https://www.youtube.com/channel/UCJxfY2hZjoSDSrQ1aRXwXaQ",
    icon: SiYoutube,
    label: "YouTube",
  },
];

function NavLink({
  href,
  children,
  className,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const isHash = href.includes("#");
  if (isHash) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link
      to={href as any}
      data-ocid="nav.link"
      className={className}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close menu on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setExpanded(null);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "shadow-xl shadow-navy/20" : ""}`}
        style={{
          background:
            "linear-gradient(135deg, oklch(var(--nav-bg)) 0%, oklch(var(--nav-bg-alt)) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              data-ocid="nav.link"
              className="flex items-center gap-3 group flex-shrink-0"
              onClick={closeMenu}
            >
              <img
                src="https://nttcdimapur.org.in/wp-content/uploads/2015/05/nttclogo.jpg"
                alt="NTTC Logo"
                className="w-10 h-10 object-contain"
              />
              <div className="leading-tight">
                <div className="text-white font-display font-bold text-sm tracking-wide">
                  NTTC
                </div>
                <div className="text-gold text-[10px] font-semibold tracking-widest uppercase">
                  Dimapur
                </div>
              </div>
            </Link>

            {/* Right side: Admin + Hamburger */}
            <div className="flex items-center gap-3">
              <a
                href="/admin"
                data-ocid="nav.link"
                className="px-4 py-1.5 rounded-full bg-gold text-navy text-xs font-bold hover:bg-gold-light transition-colors"
              >
                Admin
              </a>

              <button
                type="button"
                data-ocid="nav.hamburger"
                className="flex items-center gap-1.5 text-white px-3 py-2 rounded-lg hover:bg-white/10 transition-colors border border-white/20"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
                <span className="text-xs font-semibold tracking-wide hidden sm:inline">
                  {menuOpen ? "Close" : "Menu"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen overlay menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closeMenu}
            onKeyDown={(e) => e.key === "Enter" && closeMenu()}
            role="button"
            tabIndex={0}
            aria-label="Close menu"
          />

          {/* Menu panel — slides in from right */}
          <div
            className="relative ml-auto w-full max-w-sm h-full flex flex-col shadow-2xl overflow-hidden"
            style={{ background: "oklch(var(--nav-bg))" }}
          >
            {/* Panel header */}
            <div
              className="flex items-center justify-between px-5 py-4 border-b border-white/10"
              style={{ background: "oklch(var(--nav-bg-alt))" }}
            >
              <span className="text-white font-display font-bold text-base tracking-wide">
                Navigation
              </span>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="text-white/70 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav items */}
            <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.dropdown ? (
                    <>
                      <button
                        type="button"
                        data-ocid="nav.dropdown-trigger"
                        onClick={() =>
                          setExpanded(
                            expanded === item.label ? null : item.label,
                          )
                        }
                        className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors"
                      >
                        {item.label}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            expanded === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {expanded === item.label && (
                        <div className="pl-4 mt-0.5 space-y-0.5 mb-1">
                          {item.dropdown.map((sub) => (
                            <NavLink
                              key={sub.label}
                              href={sub.href}
                              onClick={closeMenu}
                              className="flex items-center gap-2 px-4 py-2 text-xs text-white/60 hover:text-gold rounded-lg hover:bg-white/5 transition-colors"
                            >
                              <span className="text-gold/40">›</span>
                              {sub.label}
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.href as any}
                      data-ocid="nav.link"
                      onClick={closeMenu}
                      className="flex items-center px-4 py-2.5 text-sm font-semibold rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Social icons + admin at bottom */}
            <div
              className="px-5 py-4 border-t border-white/10 space-y-3"
              style={{ background: "oklch(var(--nav-bg-alt))" }}
            >
              <div className="flex items-center gap-3">
                {socialLinks.map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-2.5 rounded-lg bg-gold/90 text-navy hover:bg-gold hover:text-navy transition-all shadow-sm border border-gold/30"
                  >
                    <Icon size={18} />
                  </a>
                ))}
                <span className="text-white/40 text-xs ml-1">Follow Us</span>
              </div>
              <a
                href="/admin"
                data-ocid="nav.admin"
                className="flex items-center justify-center w-full px-4 py-2.5 rounded-lg bg-gold text-navy text-sm font-bold hover:bg-gold-light transition-colors"
              >
                Admin Panel →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
