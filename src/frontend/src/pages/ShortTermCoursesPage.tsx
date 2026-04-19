import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const courses = [
  {
    sn: 1,
    name: "Machinist Course",
    eligibility: "Class-10",
    duration: "2 years",
  },
  {
    sn: 2,
    name: "Certificate in Tool & Die Making",
    eligibility: "Class-10",
    duration: "1 year",
  },
  {
    sn: 3,
    name: "Multi-Skill Development Course",
    eligibility: "Class-8",
    duration: "6 months",
  },
  {
    sn: 4,
    name: "Certificate CNC Programming & Operating (Lathe & Milling)",
    eligibility: "Class-10",
    duration: "6 months",
  },
  {
    sn: 5,
    name: "Welding Fabrication (Arc)",
    eligibility: "Class-5",
    duration: "3 months",
  },
  {
    sn: 6,
    name: "Welding Fabrication (Arc & Gas)",
    eligibility: "Class-5",
    duration: "6 months",
  },
  {
    sn: 7,
    name: "Sheet Metal Fabrication",
    eligibility: "Class-5",
    duration: "2 months",
  },
  {
    sn: 8,
    name: "Auto CAD",
    eligibility: "Any technical student",
    duration: "1 month & 3 months",
  },
  {
    sn: 9,
    name: "Pro-E (Creo-1)",
    eligibility: "Class-10",
    duration: "1 month",
  },
  { sn: 10, name: "CATIA V5R20", eligibility: "Class-10", duration: "1 month" },
  {
    sn: 11,
    name: "Diploma in Computer Application",
    eligibility: "Class-10",
    duration: "6 months",
  },
  {
    sn: 12,
    name: "Desktop Publishing",
    eligibility: "Class-10",
    duration: "3 months",
  },
  {
    sn: 13,
    name: "Graphic Designing",
    eligibility: "Class-10",
    duration: "3 months",
  },
  {
    sn: 14,
    name: "Video Editing",
    eligibility: "Class-10",
    duration: "3 months",
  },
  {
    sn: 15,
    name: "Web Designing",
    eligibility: "Class-10",
    duration: "6 months",
  },
  {
    sn: 16,
    name: "Computer Hardware & Basic Networking",
    eligibility: "Class-10",
    duration: "2 months",
  },
  {
    sn: 17,
    name: "Advance Diploma in Multimedia",
    eligibility: "Class-10",
    duration: "1 year",
  },
  {
    sn: 18,
    name: "Advance Machining Course",
    eligibility: "Class-10",
    duration: "1 year",
  },
  {
    sn: 19,
    name: "Assistant Electrician",
    eligibility: "Class-10",
    duration: "2 months",
  },
  {
    sn: 20,
    name: "House Wiring & Maintenance",
    eligibility: "Class-8",
    duration: "1 month",
  },
  {
    sn: 21,
    name: "Plumber General",
    eligibility: "Class-6",
    duration: "2 months",
  },
  {
    sn: 22,
    name: "Mechanic – Four Wheeler",
    eligibility: "Class-8",
    duration: "2 months",
  },
  {
    sn: 23,
    name: "Body Repair Technician",
    eligibility: "Class-8",
    duration: "2 months",
  },
  {
    sn: 24,
    name: "Food Processing – Craft Baker",
    eligibility: "Class-8",
    duration: "1 month",
  },
  {
    sn: 25,
    name: "Food Processing – Squash/Jam/Jelly/Ketchup Making",
    eligibility: "Class-8",
    duration: "1 month",
  },
  {
    sn: 26,
    name: "Soap/Shampoo/Detergent Making",
    eligibility: "Class-8",
    duration: "1 month",
  },
];

const notes = [
  "Interested candidates may get course detail information from office of NTTC, Dimapur.",
  "Sponsored candidates by any Organization/Agency/Department may contact for need based courses.",
  "Course Enquiry Form may be collected from O/o. NTTC, Dimapur during office hours.",
  "Regarding Career in Multimedia courses, course Package may be restructured depending on interest of candidates.",
  "Minimum of 10 candidates per batch required for conducting each course.",
  "Any discretionary not mentioned, power to vary shall be vested to the Management of NTTC, Dimapur.",
];

export function ShortTermCoursesPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Short Term Courses"
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "Short Term Courses" },
        ]}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6 mb-8">
          <h2 className="font-display font-bold text-xl text-foreground mb-2">
            Short Term Courses at NTTC
          </h2>
          <p className="text-muted-foreground text-sm">
            26 job-ready courses ranging from 1 month to 2 years covering
            machining, welding, computers, multimedia, electrical, and food
            processing trades.
          </p>
        </div>
        <div className="rounded-xl overflow-hidden border border-border shadow-sm mb-8">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr
                  style={{
                    background: "linear-gradient(135deg, #0f1e3d, #162d55)",
                  }}
                >
                  {["Sl.No", "Name of Course", "Eligibility", "Duration"].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-white font-semibold text-xs uppercase tracking-wide"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr
                    key={c.sn}
                    className={c.sn % 2 === 0 ? "bg-secondary/30" : "bg-white"}
                  >
                    <td className="px-4 py-2.5 text-xs text-muted-foreground font-medium">
                      {c.sn}
                    </td>
                    <td className="px-4 py-2.5 text-sm text-foreground font-medium">
                      {c.name}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-muted-foreground">
                      {c.eligibility}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-muted-foreground">
                      {c.duration}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="bg-secondary/30 rounded-xl border border-border p-6">
          <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
            Important Notes
          </h3>
          <ol className="space-y-2">
            {notes.map((note) => (
              <li
                key={note}
                className="flex items-start gap-3 text-sm text-muted-foreground"
              >
                <span className="font-bold text-foreground flex-shrink-0">
                  {notes.indexOf(note) + 1}.
                </span>
                {note}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </PublicLayout>
  );
}
