import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

export function DDUGKYPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="DDU-GKY"
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "DDU-GKY" },
        ]}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              "Ministry of Rural Development",
              "NSDC Partner",
              "Rural Youth 15–35",
              "Placement Guaranteed",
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
            DDU-GKY – Deen Dayal Upadhyaya Grameen Kaushalya Yojana
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-3">
            DDU-GKY is a part of the National Rural Livelihood Mission (NRLM),
            tasked with the dual objectives of adding diversity to the incomes
            of rural poor families and catering to the career aspirations of
            rural youth. The programme is funded by the Ministry of Rural
            Development, Government of India.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            NTTC Dimapur has been implementing DDU-GKY programmes, providing
            free skill training and placement assistance to rural youth from
            Nagaland and the Northeast region. The training is entirely funded
            by the government and comes with a mandatory placement guarantee.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-border shadow-sm p-6">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
              Programme Features
            </h3>
            <ul className="space-y-2">
              {[
                "Free training for rural youth",
                "Training duration: 3 to 12 months",
                "Mandatory placement – minimum 70% of trained candidates",
                "Post-placement tracking for 12 months",
                "Residential facilities wherever required",
                "Stipend during training period",
                "Nationally recognised certification",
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
              Eligibility
            </h3>
            <div className="space-y-3">
              {[
                {
                  label: "Age",
                  value: "15 to 35 years (relaxed for SC/ST/Women/PwD)",
                },
                {
                  label: "Residence",
                  value: "Rural areas of Nagaland / NE Region",
                },
                {
                  label: "Education",
                  value: "Class VIII to XII (varies by trade)",
                },
                { label: "Cost", value: "Completely FREE (Govt. funded)" },
              ].map((d) => (
                <div
                  key={d.label}
                  className="flex gap-2 text-sm border-b border-border pb-2 last:border-0"
                >
                  <span className="text-muted-foreground w-24 flex-shrink-0">
                    {d.label}:
                  </span>
                  <span className="font-medium text-foreground">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-secondary/30 rounded-xl border border-border p-6">
          <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-3">
            Contact for DDU-GKY
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            For DDU-GKY enquiries, contact <strong>Er. Ebipeni Ezung</strong>{" "}
            (DDU-GKY Coordinator) at <strong>9612160771</strong> or visit NTTC
            office, Dimapur.
          </p>
        </div>
      </div>
    </PublicLayout>
  );
}
