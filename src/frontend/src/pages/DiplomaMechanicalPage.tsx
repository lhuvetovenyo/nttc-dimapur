import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

export function DiplomaMechanicalPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Diploma in Mechanical Engineering"
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "Diploma in Mechanical Engineering" },
        ]}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              "3 Year Programme",
              "AICTE Approved",
              "SCTE Nagaland Affiliated",
              "Class X Eligibility",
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
            Programme Overview
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            The Diploma in Mechanical Engineering is a three-year full-time
            programme approved by AICTE, New Delhi and affiliated to the State
            Council of Technical Education (SCTE), Nagaland. It is designed to
            provide students with a solid foundation in mechanical engineering
            principles and practical skills in modern manufacturing, tooling,
            and design.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Students gain hands-on experience with conventional machines, CNC
            machines, CAD/CAM software, fabrication, and quality inspection
            through the well-equipped workshops and labs at NTTC.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-border shadow-sm p-6">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
              Programme Highlights
            </h3>
            <ul className="space-y-2">
              {[
                "AICTE approved curriculum",
                "6-semester structured programme",
                "Hands-on CNC & CAD/CAM training",
                "Tool & die making specialisation",
                "Industrial visits & OJT",
                "Placement assistance",
                "Modern workshop with conventional & hi-tech machines",
              ].map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-border shadow-sm p-6">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
              Admission Details
            </h3>
            <div className="space-y-3">
              {[
                { label: "Duration", value: "3 Years (6 Semesters)" },
                {
                  label: "Eligibility",
                  value: "Class X passed from recognised Board",
                },
                { label: "Intake", value: "As per AICTE norms" },
                {
                  label: "Affiliation",
                  value: "State Council of Technical Education, Nagaland",
                },
                { label: "Approval", value: "AICTE, New Delhi" },
              ].map((d) => (
                <div
                  key={d.label}
                  className="flex justify-between text-sm border-b border-border pb-2 last:border-0"
                >
                  <span className="text-muted-foreground">{d.label}</span>
                  <span className="font-medium text-foreground text-right max-w-[55%]">
                    {d.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
            Core Subjects Covered
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              "Engineering Drawing & Graphics",
              "Workshop Technology",
              "Engineering Mathematics",
              "Applied Physics & Chemistry",
              "Machine Design",
              "Manufacturing Processes",
              "CNC Programming & Operation",
              "CAD/CAM",
              "Tool & Die Design",
              "Quality Control & Inspection",
              "Heat Treatment",
              "Project Work & Seminar",
            ].map((subj) => (
              <div
                key={subj}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                {subj}
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
