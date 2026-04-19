import { BookOpen, FileText, Gift, Home, Star, Users } from "lucide-react";

const cards = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Prospectus",
    desc: "Download the detailed prospectus covering all programs, fee structure, eligibility criteria, and academic calendar for 2024-25.",
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Application Forms",
    desc: "Fill out the online or offline application form. Ensure you have your 10th/12th marksheet, ID proof, and passport photo ready.",
  },
  {
    icon: <Gift className="w-6 h-6" />,
    title: "Scholarship & Incentives",
    desc: "Various scholarships available for SC/ST/OBC students, merit-based awards, and government incentive schemes for technical education.",
  },
  {
    icon: <Home className="w-6 h-6" />,
    title: "Hostel Facility",
    desc: "On-campus hostel accommodation available for outstation students with separate facilities for boys and girls, including mess and security.",
  },
  {
    icon: <Star className="w-6 h-6" />,
    title: "Students Affairs & Awards",
    desc: "Active student body, annual techfest, sports facilities, and recognition programs for academic and technical excellence.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Placement Cell",
    desc: "Dedicated placement cell with industry partnerships facilitating campus recruitment, internships, and career guidance programs.",
  },
];

export function AdmissionSection() {
  return (
    <section id="admission" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-bold uppercase tracking-widest mb-4">
            Join Us
          </span>
          <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mb-3">
            Admissions
          </h2>
          <p className="text-muted-foreground text-sm max-w-lg mx-auto">
            Begin your journey at NTTC. Admissions open for 2024-25 session
            across all diploma and short-term programs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {cards.map((c, i) => (
            <div
              key={c.title}
              data-ocid={`admission.item.${i + 1}`}
              className="group border border-border hover:border-gold/40 rounded-xl p-6 hover:shadow-lg transition-all duration-300 bg-background"
            >
              <div className="w-12 h-12 rounded-xl bg-navy/8 text-navy group-hover:bg-navy group-hover:text-gold flex items-center justify-center mb-4 transition-all duration-300">
                {c.icon}
              </div>
              <h3 className="font-display font-bold text-navy text-base mb-2">
                {c.title}
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {c.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#contact"
            data-ocid="admission.primary_button"
            className="px-8 py-3 rounded-full bg-navy text-white font-bold text-sm hover:bg-navy-dark transition-colors shadow-lg"
          >
            Download Prospectus
          </a>
          <a
            href="#contact"
            data-ocid="admission.secondary_button"
            className="px-8 py-3 rounded-full border-2 border-navy text-navy font-bold text-sm hover:bg-navy hover:text-white transition-all"
          >
            Apply Online
          </a>
        </div>
      </div>
    </section>
  );
}
