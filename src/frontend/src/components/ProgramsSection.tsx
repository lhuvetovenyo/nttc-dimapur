import {
  Briefcase,
  GraduationCap,
  Layers,
  Monitor,
  Star,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import type { Program } from "../backend.d";

const ICON_MAP: Record<string, React.ReactNode> = {
  mechanical: <Wrench className="w-6 h-6" />,
  computer: <Monitor className="w-6 h-6" />,
  vocational: <Layers className="w-6 h-6" />,
  career: <TrendingUp className="w-6 h-6" />,
  pmkvy: <Star className="w-6 h-6" />,
  ddugky: <Users className="w-6 h-6" />,
  skill: <GraduationCap className="w-6 h-6" />,
  placement: <Briefcase className="w-6 h-6" />,
};

const DEFAULT_PROGRAMS: Program[] = [
  {
    title: "Diploma in Mechanical Engineering",
    description:
      "3-year AICTE approved diploma program with state-of-the-art workshop facilities including CNC machines, milling, and precision engineering equipment.",
    iconName: "mechanical",
    order: BigInt(1),
  },
  {
    title: "Diploma in Computer Science & Engineering",
    description:
      "3-year diploma program with modern computer labs, software development focus, and industry-aligned curriculum for the digital economy.",
    iconName: "computer",
    order: BigInt(2),
  },
  {
    title: "Diploma Vocational (D.Voc)",
    description:
      "2-year industry-integrated program with intensive practical training, combining vocational skills with theoretical knowledge for immediate employment.",
    iconName: "vocational",
    order: BigInt(3),
  },
  {
    title: "Career Development Programmes",
    description:
      "Flexible duration programs for skill enhancement and career growth, tailored to industry demands and individual professional development needs.",
    iconName: "career",
    order: BigInt(4),
  },
  {
    title: "Short Term Courses (PMKVY)",
    description:
      "Government skill development programs under Pradhan Mantri Kaushal Vikas Yojana, offering free certified training in high-demand sectors.",
    iconName: "pmkvy",
    order: BigInt(5),
  },
  {
    title: "DDU-GKY Courses",
    description:
      "Deen Dayal Upadhyaya Grameen Kaushalya Yojana skill programs for rural youth, with placement support and stipend assistance.",
    iconName: "ddugky",
    order: BigInt(6),
  },
  {
    title: "Skill Training",
    description:
      "Industry-aligned practical skill training modules designed for rapid skill acquisition and direct entry into the workforce.",
    iconName: "skill",
    order: BigInt(7),
  },
  {
    title: "Placement Support",
    description:
      "Dedicated placement cell with strong industry connections, facilitating campus interviews, job fairs, and career counselling for all students.",
    iconName: "placement",
    order: BigInt(8),
  },
];

interface Props {
  programs?: Program[];
}

export function ProgramsSection({ programs }: Props) {
  const items = programs && programs.length > 0 ? programs : DEFAULT_PROGRAMS;

  return (
    <section id="programs" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-bold uppercase tracking-widest mb-4">
            Academic Programs
          </span>
          <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mb-3">
            Our Programs & Courses
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            From diploma engineering to government skill development \u2014 we
            offer a full spectrum of technical training for every aspirant.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((p, i) => {
            const icon = ICON_MAP[p.iconName] ?? ICON_MAP.skill;
            return (
              <div
                key={p.title}
                data-ocid={`programs.item.${i + 1}`}
                className="group bg-white rounded-xl border border-border hover:border-gold/40 shadow-sm hover:shadow-lg transition-all duration-300 p-6 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-navy/8 text-navy group-hover:bg-navy group-hover:text-gold flex items-center justify-center mb-4 transition-all duration-300">
                  {icon}
                </div>
                <h3 className="font-display font-bold text-navy text-base leading-snug mb-2">
                  {p.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed flex-1">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
