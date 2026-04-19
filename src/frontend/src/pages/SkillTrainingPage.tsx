import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

export function SkillTrainingPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Skill Training"
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "Skill Training" },
        ]}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h2 className="font-display font-bold text-xl text-foreground mb-3">
            Skill Training Programmes
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-3">
            NTTC offers a wide range of skill development training programmes
            aligned with the National Skills Qualifications Framework (NSQF).
            These programmes are designed to impart industry-relevant skills to
            youth, school dropouts, and working professionals seeking to upgrade
            their expertise.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Training is delivered by qualified instructors with real-world
            industry experience, using state-of-the-art equipment and modern
            curriculum developed in consultation with Sector Skill Councils
            (SSCs).
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {[
            {
              title: "Manufacturing & Engineering",
              trades: [
                "CNC Machinist",
                "Tool & Die Making",
                "Welder (Arc & MIG)",
                "Sheet Metal Worker",
                "Fitter",
              ],
            },
            {
              title: "IT & Electronics",
              trades: [
                "Computer Application",
                "Hardware & Networking",
                "Web Design",
                "Graphic Design",
                "Video Editing",
              ],
            },
            {
              title: "Vocational & Allied",
              trades: [
                "Electrician",
                "Plumber",
                "Four-Wheeler Mechanic",
                "Body Repair",
                "Food Processing",
              ],
            },
          ].map((sec) => (
            <div
              key={sec.title}
              className="bg-white rounded-xl border border-border shadow-sm p-5"
            >
              <h3
                className="font-bold text-sm text-foreground mb-3"
                style={{ color: "#0f1e3d" }}
              >
                {sec.title}
              </h3>
              <ul className="space-y-1.5">
                {sec.trades.map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
            Multi-Skill Development
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            NTTC's Multi-Skill Development Course (6 months, Class VIII
            eligibility) provides a comprehensive introduction across multiple
            trades, helping candidates identify their aptitude before
            specialising. This is particularly beneficial for rural youth and
            school dropouts seeking livelihood improvement.
          </p>
        </div>
      </div>
    </PublicLayout>
  );
}
