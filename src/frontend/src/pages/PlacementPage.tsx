import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

export function PlacementPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Placement Cell"
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "Placement" },
        ]}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h2 className="font-display font-bold text-xl text-foreground mb-3">
            Placement &amp; Career Services
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-3">
            NTTC's Placement Cell is dedicated to bridging the gap between our
            trained students and prospective employers. We maintain an active
            database of our diploma graduates and short-term course completers,
            facilitating job placements across Nagaland, the Northeast, and
            beyond.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Our Placement Officer coordinates with industries, companies, and
            government organisations to bring campus placement drives to NTTC,
            ensuring our students have maximum employment opportunities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-border shadow-sm p-6">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
              Our Services
            </h3>
            <ul className="space-y-2">
              {[
                "Maintenance of graduate biodata database",
                "Campus placement interviews",
                "On-the-Job Training (OJT) coordination",
                "Career counselling and guidance",
                "Resume writing workshops",
                "Interview preparation sessions",
                "Job fairs and industry networking events",
                "Tie-ups with local and national industries",
              ].map((s) => (
                <li
                  key={s}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-border shadow-sm p-6">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
              Placement Stats
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "70%+", label: "Placement Rate" },
                { value: "10,000+", label: "Alumni Placed" },
                { value: "50+", label: "Industry Partners" },
                { value: "18 yrs", label: "Of Excellence" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-secondary/30 rounded-lg p-4 text-center"
                >
                  <div className="font-bold text-xl text-primary">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-xs mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-secondary/30 rounded-xl border border-border p-6">
          <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-3">
            Contact Placement Cell
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            For placement enquiries, campus recruitment drives, or OJT
            arrangements, please contact our Placement Officer:
          </p>
          <div className="mt-3 p-4 bg-white rounded-lg border border-border">
            <div className="font-semibold text-foreground">
              P. Sorenthung Kithan
            </div>
            <div className="text-muted-foreground text-sm">
              Placement Officer, NTTC Dimapur
            </div>
            <div className="text-primary text-sm font-semibold mt-1">
              +91 9089995507
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
