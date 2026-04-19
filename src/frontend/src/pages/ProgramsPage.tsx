import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const programs = [
  {
    category: "Diploma Programs",
    items: [
      {
        title: "Diploma in Mechanical Engineering",
        href: "/programs/diploma-mechanical",
        duration: "3 Years",
        eligibility: "Class X passed",
        desc: "AICTE approved full-time diploma with CAD/CAM, CNC, and manufacturing focus.",
      },
      {
        title: "Diploma in Computer Science & Engineering",
        href: "/programs/diploma-cs",
        duration: "3 Years",
        eligibility: "Class X passed",
        desc: "NEP 2020 aligned with AI, cloud computing, cybersecurity, and programming.",
      },
      {
        title: "Diploma Vocational (D.Voc)",
        href: "/programs/diploma-vocational",
        duration: "3 Years",
        eligibility: "Class X passed",
        desc: "NSQF-aligned industry-integrated vocational programme in Automobile sector.",
      },
    ],
  },
  {
    category: "Government Skill Schemes",
    items: [
      {
        title: "PMKVY",
        href: "/programs/pmkvy",
        duration: "Flexible",
        eligibility: "Varies by trade",
        desc: "Pradhan Mantri Kaushal Vikas Yojana funded industry-linked skill development.",
      },
      {
        title: "DDU-GKY",
        href: "/programs/ddugky",
        duration: "Flexible",
        eligibility: "Rural youth 15-35",
        desc: "Deen Dayal Upadhyaya Grameen Kaushalya Yojana rural skilling programme.",
      },
      {
        title: "Skill Training",
        href: "/programs/skill-training",
        duration: "Flexible",
        eligibility: "Varies",
        desc: "Multi-skill development programmes aligned with NSQF levels.",
      },
    ],
  },
  {
    category: "Short Term Courses",
    items: [
      {
        title: "Short Term Courses (26+)",
        href: "/programs/short-term-courses",
        duration: "1–24 Months",
        eligibility: "Class V–X",
        desc: "Job-ready courses in machining, welding, CAD/CAM, computers, food processing, and more.",
      },
      {
        title: "Placement Services",
        href: "/programs/placement",
        duration: "Ongoing",
        eligibility: "NTTC Graduates",
        desc: "Campus interviews, OJT, and job arrangement through our dedicated placement cell.",
      },
    ],
  },
];

export function ProgramsPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Programs & Courses"
        breadcrumbs={[{ label: "Programs" }]}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {programs.map((cat) => (
          <section key={cat.category}>
            <h2 className="font-display font-bold text-xl text-foreground mb-5 flex items-center gap-3">
              <span className="w-1 h-7 bg-accent rounded-full" />
              {cat.category}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {cat.items.map((prog, i) => (
                <Link
                  key={prog.href}
                  to={prog.href as any}
                  data-ocid={`programs.item.${i + 1}`}
                  className="group bg-white rounded-xl border border-border shadow-sm hover:shadow-lg hover:border-primary/30 transition-all p-6 flex flex-col"
                >
                  <h3 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors mb-3">
                    {prog.title}
                  </h3>
                  <p className="text-muted-foreground text-xs flex-1 mb-4">
                    {prog.desc}
                  </p>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-3 h-3" /> {prog.duration}
                    </span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-muted-foreground">
                      {prog.eligibility}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-primary text-xs font-semibold mt-4">
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PublicLayout>
  );
}
