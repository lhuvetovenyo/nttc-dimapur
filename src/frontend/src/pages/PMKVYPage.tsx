import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

export function PMKVYPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="PMKVY"
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "PMKVY" },
        ]}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              "Government Funded",
              "NSDC Partner",
              "Industry-Linked",
              "Free Training",
            ].map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary"
              >
                {t}
              </span>
            ))}
          </div>
          <h2 className="font-display font-bold text-xl text-foreground mb-3">
            Pradhan Mantri Kaushal Vikas Yojana (PMKVY)
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-3">
            PMKVY is the flagship scheme of the Ministry of Skill Development
            &amp; Entrepreneurship (MSDE) implemented by the National Skill
            Development Corporation (NSDC). NTTC Dimapur is an authorised
            Training Partner under this scheme, delivering quality skill
            development training to youth across Nagaland.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The scheme aims to enable a large number of Indian youth to take up
            industry-relevant skill training that will help them in securing a
            better livelihood. Candidates with prior learning experience or
            skills are also assessed and certified under the Recognition of
            Prior Learning (RPL) component.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-border shadow-sm p-6">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
              Key Features of PMKVY
            </h3>
            <ul className="space-y-2">
              {[
                "Short-duration skill training programmes",
                "Monetary reward on certification",
                "Training cost borne by the Government",
                "Industry-recognised certification",
                "Sector Skill Council assessed and certified",
                "Placement assistance post training",
                "Recognition of Prior Learning (RPL)",
              ].map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-border shadow-sm p-6">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
              Trades Offered at NTTC
            </h3>
            <ul className="space-y-2">
              {[
                "Welder (Fabrication & Fitting)",
                "CNC Operator / Machinist",
                "Computer Hardware & Networking",
                "Graphic Designer",
                "Web Designer",
                "Domestic Data Entry Operator",
                "Assistant Electrician",
                "Mechanic – Four Wheeler",
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-secondary/30 rounded-xl border border-border p-6">
          <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-3">
            How to Apply
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Interested candidates may visit the NTTC office at New Industrial
            Estate, Sub-Jail Junction (Tinali), Diphu Road-NH-36, Dimapur or
            call <strong>03862-248008 / 09436005766</strong>. You may also email
            us at <strong>nttcdimapur@gmail.com</strong> for the current batch
            schedule and available trades.
          </p>
        </div>
      </div>
    </PublicLayout>
  );
}
