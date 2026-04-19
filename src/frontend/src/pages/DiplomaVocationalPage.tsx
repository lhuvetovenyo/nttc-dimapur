import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

export function DiplomaVocationalPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Diploma Vocational (D.Voc)"
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "Diploma Vocational" },
        ]}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              "3 Year Programme",
              "NSQF Aligned",
              "Automobile Sector",
              "Class X Eligibility",
              "Industry-Integrated",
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
            D.Voc – Diploma in Vocation
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-3">
            The D.Voc (Diploma in Vocation) is an industry-integrated vocational
            programme under NSQF (National Skills Qualifications Framework) in
            the Automobile Sector. It is skill-oriented, aligned with national
            standards, and offers multiple exit points enabling learners to
            enter the workforce at various stages.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The programme progresses through NSQF Level III, Level IV, and Level
            V over three years, with each level exit carrying a recognised
            certificate.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-border shadow-sm p-6">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
              Key Features
            </h3>
            <ul className="space-y-3">
              {[
                {
                  label: "Skill Oriented",
                  desc: "Hands-on practical training with industry equipment",
                },
                {
                  label: "NSQF Aligned",
                  desc: "Nationally recognised qualification framework",
                },
                {
                  label: "Industry-Integrated",
                  desc: "Curriculum developed with industry partners",
                },
                {
                  label: "Multiple Exit Points",
                  desc: "Flexibility to exit at Level III, IV, or V",
                },
              ].map((f) => (
                <li key={f.label} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm text-foreground">
                      {f.label}
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {f.desc}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-border shadow-sm p-6">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
              Programme Structure
            </h3>
            <div className="space-y-3">
              {[
                {
                  year: "Year 1",
                  level: "NSQF Level III",
                  desc: "Basic skills in automotive systems and components",
                },
                {
                  year: "Year 2",
                  level: "NSQF Level IV",
                  desc: "Intermediate skills – diagnosis, repair, and maintenance",
                },
                {
                  year: "Year 3",
                  level: "NSQF Level V",
                  desc: "Advanced skills – supervision and enterprise readiness",
                },
              ].map((y) => (
                <div
                  key={y.year}
                  className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30"
                >
                  <div className="w-14 flex-shrink-0">
                    <div className="font-bold text-xs text-primary">
                      {y.year}
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {y.level}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">{y.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-3">
            Eligibility &amp; Admission
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            {[
              {
                label: "Eligibility",
                value: "Class X passed from a recognised Board",
              },
              { label: "Duration", value: "3 Years (with exit options)" },
              { label: "Sector", value: "Automobile" },
              {
                label: "Framework",
                value: "NSQF (National Skills Qualifications Framework)",
              },
            ].map((d) => (
              <div key={d.label} className="flex gap-2">
                <span className="text-muted-foreground w-28 flex-shrink-0">
                  {d.label}:
                </span>
                <span className="font-medium text-foreground">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
