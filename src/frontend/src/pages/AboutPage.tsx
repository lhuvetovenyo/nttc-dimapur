import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const subPages = [
  {
    label: "Governing Council",
    href: "/about/governing-council",
    desc: "Administrative body and registered society details",
  },
  {
    label: "Objective",
    href: "/about/objective",
    desc: "Our eight core objectives and mandate",
  },
  {
    label: "Modules of Facilities",
    href: "/about/modules-of-facilities",
    desc: "Machine shops, labs, and facilities available",
  },
  {
    label: "Infrastructure & Resources",
    href: "/about/infrastructure",
    desc: "Rooms, labs, library, internet, and sports",
  },
];

const aboutPhotos = [
  {
    src: "https://nttcdimapur.org.in/wp-content/uploads/2025/07/WhatsApp-Image-2025-06-24-at-14.40.41-1.jpg",
    alt: "NTTC Building and Staff",
  },
  {
    src: "https://nttcdimapur.org.in/wp-content/uploads/2025/07/WhatsApp-Image-2025-06-24-at-14.40.42-2.jpg",
    alt: "NTTC Campus",
  },
  {
    src: "https://nttcdimapur.org.in/wp-content/uploads/2025/07/WhatsApp-Image-2025-06-24-at-14.40.42-3.jpg",
    alt: "NTTC Training Facilities",
  },
];

export function AboutPage() {
  return (
    <PublicLayout>
      <PageBanner title="About Us" breadcrumbs={[{ label: "About Us" }]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header block */}
        <div className="bg-primary text-white rounded-xl p-6 mb-8 text-center">
          <h2 className="font-display font-bold text-xl md:text-2xl mb-1 tracking-wide">
            NAGALAND TOOL ROOM &amp; TRAINING CENTRE
          </h2>
          <p className="text-white/80 text-sm">
            NTTC has been Registered with the Govt. of Nagaland vide No. H/RS
            3873 Dt. 2/11/2004
          </p>
          <p className="text-gold font-semibold text-sm mt-2 italic">
            Technology – Innovation – Development
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-3 gap-3 mb-10 rounded-xl overflow-hidden">
          {aboutPhotos.map((photo) => (
            <div
              key={photo.src}
              className="aspect-video overflow-hidden rounded-xl"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-10">
          {/* Info card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-border shadow-sm p-6">
              {/* NTTC Logo */}
              <div className="flex justify-center mb-4">
                <img
                  src="https://nttcdimapur.org.in/wp-content/uploads/2015/05/nttclogo.jpg"
                  alt="NTTC Logo"
                  className="w-24 h-24 object-contain"
                />
              </div>
              <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4 border-b border-border pb-2">
                Contact & Location
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wide">
                    Address
                  </span>
                  <p className="text-foreground font-medium mt-0.5">
                    New Industrial Estate, Sub-Jail Junction (Tinali), Diphu
                    Road-NH-36, Dimapur: Nagaland. Pin – 797112
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wide">
                    Tele-Fax
                  </span>
                  <p className="text-foreground font-medium mt-0.5">
                    03862-248008 / 09436005766 (mob.)
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wide">
                    Email
                  </span>
                  <p className="text-foreground font-medium mt-0.5">
                    nttcdimapur@gmail.com
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wide">
                    Website
                  </span>
                  <p className="text-foreground font-medium mt-0.5">
                    www.nttcdimapur.org.in
                  </p>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-border">
                <h4 className="font-bold text-xs uppercase tracking-wide text-muted-foreground mb-3">
                  Credentials
                </h4>
                <ul className="space-y-1.5">
                  {[
                    "ISO 9001:2015 (QMS) Certified",
                    "AICTE Approved, New Delhi",
                    "Affiliated to SCTE Nagaland",
                    "Recognised by Govt. of Nagaland",
                    "Ministry of Labour & Employment",
                  ].map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-2 text-xs text-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1 flex-shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="font-display font-bold text-lg text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-6 bg-accent rounded-full" />
                PREAMBLE
              </h3>
              <div className="text-muted-foreground text-sm leading-relaxed space-y-3">
                <p>
                  The constant innovation and value creation in the technology
                  has enhanced dramatically in all spheres of life for the
                  development of the society. Key to the success of the
                  development of society is the development of micro &amp; small
                  enterprises which shall improve the employment opportunity
                  through self employment.
                </p>
                <p>
                  Tool Room &amp; Training Centre is the best platform for
                  providing common facilities and services to the industries and
                  for development of skilled manpower especially for the
                  development of youth who will be the future entrepreneur for
                  the micro &amp; small scale industries. This will lead to
                  cluster development, the unique way of competing in the global
                  market in this arena of stiff competition.
                </p>
              </div>
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-6 bg-accent rounded-full" />
                NTTC AS A TOOL ROOM
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Tool Room is the industrial set-up (common facility centre)
                where the specialized Tools, Dies, Moulds, Jigs, Fixture are
                designed and manufactured. These tools are used for mass
                production for all Plastic components, Aluminium or any casting
                parts from kitchen utensils to space components, automotive,
                agriculture &amp; industrial components, etc.
              </p>
            </div>
            <div className="bg-secondary/50 rounded-xl p-5">
              <h3 className="font-display font-bold text-base text-foreground mb-2 flex items-center gap-2">
                <span className="w-1 h-5 bg-accent rounded-full" />
                Inauguration
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                NTTC was formally inaugurated on{" "}
                <strong>9th August 2006</strong> by the then Hon'ble Minister
                Shri. Khekiho Zhimomi, Minister for Industries &amp; Commerce,
                Sericulture and Border Affairs, Govt. of Nagaland.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mt-2">
                The project has been one of the few projects of the State that
                has been completed without cost or time over run and
                commissioned in the year 2006.
              </p>
            </div>
          </div>
        </div>

        {/* Sub-page cards */}
        <div>
          <h3 className="font-display font-bold text-lg text-foreground mb-5">
            Explore More
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {subPages.map((sp, i) => (
              <Link
                key={sp.href}
                to={sp.href as any}
                data-ocid={`about.item.${i + 1}`}
                className="group bg-white rounded-xl border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all p-5"
              >
                <h4 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors mb-1">
                  {sp.label}
                </h4>
                <p className="text-muted-foreground text-xs">{sp.desc}</p>
                <div className="flex items-center gap-1 text-primary text-xs font-semibold mt-3">
                  Read More <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
