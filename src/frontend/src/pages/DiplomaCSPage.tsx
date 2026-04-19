import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const semesters = [
  {
    sem: "Semester I",
    subjects: [
      { no: 1, cat: "BASIC SCIENCE", code: "BS101", title: "Mathematics-I" },
      {
        no: 2,
        cat: "BASIC SCIENCE",
        code: "BS103",
        title: "Applied Physics-I",
      },
      {
        no: 3,
        cat: "BASIC SCIENCE",
        code: "BS105",
        title: "Applied Chemistry",
      },
      {
        no: 4,
        cat: "BASIC SCIENCE",
        code: "BS107",
        title: "Applied Physics-I Lab",
      },
      {
        no: 5,
        cat: "BASIC SCIENCE",
        code: "BS109",
        title: "Applied Chemistry Lab",
      },
      {
        no: 6,
        cat: "HUMANITIES & SOCIAL SCIENCE",
        code: "HS101",
        title: "Communication Skills in English",
      },
      {
        no: 7,
        cat: "HUMANITIES & SOCIAL SCIENCE",
        code: "HS103",
        title: "Sports & Yoga / NCC / NSS",
      },
      {
        no: 8,
        cat: "HUMANITIES & SOCIAL SCIENCE",
        code: "HS105",
        title: "Communication Skills in English Lab-I",
      },
      {
        no: 9,
        cat: "ENGINEERING SCIENCE",
        code: "ES101",
        title: "Engineering Graphics-I",
      },
      {
        no: 10,
        cat: "ENGINEERING SCIENCE",
        code: "ES103",
        title: "Engineering Workshop Practice",
      },
    ],
  },
  {
    sem: "Semester II",
    subjects: [
      { no: 1, cat: "BASIC SCIENCE", code: "BS102", title: "Mathematics-II" },
      {
        no: 2,
        cat: "BASIC SCIENCE",
        code: "BS104",
        title: "Applied Physics-II",
      },
      {
        no: 3,
        cat: "BASIC SCIENCE",
        code: "BS106",
        title: "Applied Physics-II Lab",
      },
      {
        no: 4,
        cat: "ENGINEERING SCIENCE",
        code: "ES102",
        title: "Introduction to IT Systems",
      },
      {
        no: 5,
        cat: "ENGINEERING SCIENCE",
        code: "ES104",
        title: "Fundamentals of Electrical & Electronics Engineering",
      },
      {
        no: 6,
        cat: "ENGINEERING SCIENCE",
        code: "ES106",
        title: "Engineering Mechanics",
      },
      {
        no: 7,
        cat: "ENGINEERING SCIENCE",
        code: "ES108",
        title: "Introduction to IT Systems Lab",
      },
      {
        no: 8,
        cat: "ENGINEERING SCIENCE",
        code: "ES110",
        title: "Fundamentals of Electrical & Electronics Engineering Lab",
      },
      {
        no: 9,
        cat: "ENGINEERING SCIENCE",
        code: "ES112",
        title: "Engineering Mechanics Lab",
      },
      {
        no: 10,
        cat: "HUMANITIES & SOCIAL SCIENCE",
        code: "HS106",
        title: "Communication Skills in English Lab-II",
      },
      {
        no: 11,
        cat: "MANDATORY AUDIT COURSE",
        code: "AU102",
        title: "Environmental Science",
      },
    ],
  },
  {
    sem: "Semester III",
    subjects: [
      {
        no: 1,
        cat: "PROGRAM CORE",
        code: "COPC201",
        title: "Computer Programming",
      },
      {
        no: 2,
        cat: "PROGRAM CORE",
        code: "COPC203",
        title: "Python Programming",
      },
      { no: 3, cat: "PROGRAM CORE", code: "COPC205", title: "Data Structures" },
      {
        no: 4,
        cat: "PROGRAM CORE",
        code: "COPC207",
        title: "Computer System Organization",
      },
      { no: 5, cat: "PROGRAM CORE", code: "COPC209", title: "Algorithms" },
      {
        no: 6,
        cat: "PROGRAM CORE",
        code: "COPC211",
        title: "Computer Programming Lab",
      },
      {
        no: 7,
        cat: "PROGRAM CORE",
        code: "COPC213",
        title: "Python Programming Lab",
      },
      {
        no: 8,
        cat: "PROGRAM CORE",
        code: "COPC215",
        title: "Data Structures Lab",
      },
      {
        no: 9,
        cat: "SUMMER INTERNSHIP-I",
        code: "SI201",
        title: "Summer Internship-I (2 weeks)",
      },
    ],
  },
  {
    sem: "Semester IV",
    subjects: [
      {
        no: 1,
        cat: "PROGRAM CORE",
        code: "COPC202",
        title: "Operating Systems",
      },
      {
        no: 2,
        cat: "PROGRAM CORE",
        code: "COPC204",
        title: "Introduction to DBMS",
      },
      {
        no: 3,
        cat: "PROGRAM CORE",
        code: "COPC206",
        title: "Computer Networks",
      },
      {
        no: 4,
        cat: "PROGRAM CORE",
        code: "COPC208",
        title: "Software Engineering",
      },
      {
        no: 5,
        cat: "PROGRAM CORE",
        code: "COPC210",
        title: "Web Technologies",
      },
      {
        no: 6,
        cat: "PROGRAM CORE",
        code: "COPC212",
        title: "Operating System Lab",
      },
      {
        no: 7,
        cat: "PROGRAM CORE",
        code: "COPC214",
        title: "Introduction to DBMS Lab",
      },
      {
        no: 8,
        cat: "PROGRAM CORE",
        code: "COPC216",
        title: "Computer Networks Lab",
      },
      {
        no: 9,
        cat: "PROGRAM CORE",
        code: "COPC218",
        title: "Web Technologies Lab",
      },
      { no: 10, cat: "MINOR PROJECT", code: "PR202", title: "Minor Project" },
      {
        no: 11,
        cat: "MANDATORY COURSE",
        code: "AU202",
        title: "Essence of Indian Knowledge and Tradition",
      },
    ],
  },
  {
    sem: "Semester V",
    subjects: [
      {
        no: 1,
        cat: "PROGRAM CORE",
        code: "COPC301",
        title: "Introduction to e-Governance",
      },
      {
        no: 2,
        cat: "PROGRAM CORE",
        code: "COPC303",
        title: "Internet of Things",
      },
      {
        no: 3,
        cat: "PROGRAM ELECTIVE",
        code: "COPE301",
        title: "Program Elective-1 (Mobile Computing)",
      },
      {
        no: 4,
        cat: "PROGRAM ELECTIVE",
        code: "COPE303",
        title: "Program Elective-2 (Information Security)",
      },
      {
        no: 5,
        cat: "PROGRAM ELECTIVE",
        code: "COPE305",
        title: "Mobile Computing Lab",
      },
      {
        no: 6,
        cat: "PROGRAM ELECTIVE",
        code: "COPE307",
        title: "Information Security Lab",
      },
      {
        no: 7,
        cat: "OPEN ELECTIVE",
        code: "OE301",
        title: "Open Elective-1 (Disaster Management)",
      },
      {
        no: 8,
        cat: "SUMMER INTERNSHIP-II",
        code: "SI301",
        title: "Summer Internship-2 (3 weeks)",
      },
      { no: 9, cat: "MAJOR PROJECT", code: "PR302", title: "Major Project" },
    ],
  },
  {
    sem: "Semester VI",
    subjects: [
      {
        no: 1,
        cat: "PROGRAM ELECTIVE",
        code: "COPE302",
        title: "Program Elective-3 (Multimedia Technologies)",
      },
      {
        no: 2,
        cat: "PROGRAM ELECTIVE",
        code: "COPE304",
        title: "Program Elective-4 (FOSS)",
      },
      {
        no: 3,
        cat: "PROGRAM ELECTIVE",
        code: "COPE306",
        title: "Multimedia Technologies Lab",
      },
      { no: 4, cat: "PROGRAM ELECTIVE", code: "COPE308", title: "FOSS Lab" },
      {
        no: 5,
        cat: "HUMANITIES & SOCIAL SCIENCE",
        code: "HS302",
        title: "Entrepreneurship and Start-ups",
      },
      {
        no: 6,
        cat: "OPEN ELECTIVE",
        code: "COOE302",
        title: "Open Elective-2 (Artificial Intelligence)",
      },
      {
        no: 7,
        cat: "MANDATORY COURSE",
        code: "AU302",
        title: "Indian Constitution",
      },
      { no: 8, cat: "MAJOR PROJECT", code: "PR302", title: "Project" },
      { no: 9, cat: "SEMINAR", code: "SE302", title: "Technical Seminar" },
    ],
  },
];

function SemesterTable({
  subjects,
}: { subjects: (typeof semesters)[0]["subjects"] }) {
  return (
    <div className="rounded-xl overflow-hidden border border-border">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr
              style={{
                background: "linear-gradient(135deg, #0f1e3d, #162d55)",
              }}
            >
              {["Sl.No", "Category", "Code", "Course Title"].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-white font-semibold text-xs uppercase tracking-wide"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {subjects.map((s, i) => (
              <tr
                key={s.code}
                className={i % 2 === 0 ? "bg-white" : "bg-secondary/30"}
              >
                <td className="px-4 py-2.5 text-xs text-muted-foreground">
                  {s.no}
                </td>
                <td className="px-4 py-2.5 text-xs text-muted-foreground">
                  {s.cat}
                </td>
                <td className="px-4 py-2.5 text-xs font-mono font-semibold text-primary">
                  {s.code}
                </td>
                <td className="px-4 py-2.5 text-xs text-foreground">
                  {s.title}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function DiplomaCSPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Diploma in Computer Science & Engineering"
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "Diploma CS & Engineering" },
        ]}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              "3 Year Programme",
              "AICTE Approved",
              "NEP 2020 Curriculum",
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
          <p className="text-muted-foreground text-sm leading-relaxed mb-3">
            The Diploma in Computer Science and Engineering is a three-year
            program designed to provide students with a solid foundation in
            computing, programming, software development, and IT infrastructure.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The course follows the AICTE Model Curriculum based on the National
            Education Policy (NEP) 2020, ensuring students are equipped with the
            latest industry-relevant skills.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-4">
            Program Highlights
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "Comprehensive training in programming languages, databases, networking, and web technologies",
              "Latest trends in software development, cybersecurity, AI, and cloud computing",
              "Well-equipped computer labs with industry-standard software",
              "Real-world learning through projects, internships, and workshops",
              "Summer internships after Semesters III and V",
              "Major project in final year with technical seminar",
            ].map((h) => (
              <div
                key={h}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                {h}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display font-bold text-lg text-foreground mb-5">
            Curriculum – Semester-wise Subject List
          </h3>
          <Tabs defaultValue="sem1">
            <TabsList className="flex flex-wrap h-auto gap-1 mb-6 bg-secondary/50 p-1 rounded-lg">
              {semesters.map((s, i) => (
                <TabsTrigger
                  key={s.sem}
                  value={`sem${i + 1}`}
                  className="text-xs"
                >
                  {s.sem}
                </TabsTrigger>
              ))}
            </TabsList>
            {semesters.map((s, i) => (
              <TabsContent key={s.sem} value={`sem${i + 1}`}>
                <SemesterTable subjects={s.subjects} />
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </PublicLayout>
  );
}
