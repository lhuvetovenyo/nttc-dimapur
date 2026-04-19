import { Link } from "@tanstack/react-router";
import { ArrowUp, Facebook, Twitter, Youtube } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Technology", href: "/technology" },
  { label: "Admission", href: "/admission" },
  { label: "Press Release", href: "/notifications" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Accreditation", href: "/accreditation" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background:
          "linear-gradient(135deg, oklch(var(--nav-bg)) 0%, oklch(var(--nav-bg-alt)) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/nttc-logo-transparent.dim_200x200.png"
                alt="NTTC Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <div className="text-white font-display font-bold text-base leading-tight">
                  Nagaland Tool Room &amp;
                </div>
                <div className="text-white font-display font-bold text-base leading-tight">
                  Training Centre
                </div>
                <div className="text-gold text-xs font-semibold tracking-widest mt-0.5">
                  DIMAPUR, NAGALAND
                </div>
              </div>
            </div>
            <p className="text-white/55 text-xs leading-relaxed mb-2">
              New Industrial Estate, Sub-Jail Junction (Tinali), NH-36 Diphu
              Road, Dimapur: Nagaland – 797113
            </p>
            <p className="text-white/55 text-xs mb-1">nttcdimapur@gmail.com</p>
            <p className="text-white/55 text-xs mb-1">
              Tele-Fax: 03862-248008 / 09436005766
            </p>
            <p className="text-white/55 text-xs">Office: 9:00 AM – 5:00 PM</p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.facebook.com/Nagaland-Tool-Room-Training-Centre-1107045646008412/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-gold/20 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://twitter.com/nttcweb"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-gold/20 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.youtube.com/channel/UCJxfY2hZjoSDSrQ1aRXwXaQ"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-gold/20 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href as any}
                    className="text-white/55 hover:text-gold text-xs transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/40 group-hover:bg-gold transition-colors" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Recognition */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Recognition &amp; Affiliation
            </h4>
            <div className="space-y-2">
              {[
                "ISO 9001:2015 Certified",
                "AICTE Approved, New Delhi",
                "NSDC-SSC Partner",
                "SCTE Nagaland Affiliated",
                "Ministry of MSME Supported",
                "Ministry of Labour Recognised",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                  <span className="text-white/55 text-xs">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © 2015 – {year} Nagaland Tool Room &amp; Training Centre, Dimapur.
            All Rights Reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-gold/20 flex items-center justify-center text-white/60 hover:text-gold transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
