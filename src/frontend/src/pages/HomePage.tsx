import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Monitor,
  Users,
  Wrench,
} from "lucide-react";
import { HeroSection } from "../components/HeroSection";
import { Navbar } from "../components/Navbar";
import { SiteFooter } from "../components/SiteFooter";
import { TopBar } from "../components/TopBar";
import { usePublishedNews } from "../hooks/useQueries";

const highlights = [
  { icon: Award, label: "ISO 9001:2015", sub: "Quality Certified" },
  { icon: BookOpen, label: "AICTE Approved", sub: "New Delhi" },
  { icon: Users, label: "10,000+", sub: "Alumni Placed" },
  { icon: Wrench, label: "26+ Courses", sub: "Short & Long Term" },
];

const featuredPrograms = [
  {
    title: "Diploma in Mechanical Engineering",
    duration: "3 Years",
    href: "/programs/diploma-mechanical",
    desc: "AICTE approved full-time diploma with hands-on machining and tooling.",
  },
  {
    title: "Diploma in CS & Engineering",
    duration: "3 Years",
    href: "/programs/diploma-cs",
    desc: "NEP 2020 aligned curriculum covering programming, networking, AI, and cloud computing.",
  },
  {
    title: "Diploma Vocational (D.Voc)",
    duration: "3 Years",
    href: "/programs/diploma-vocational",
    desc: "Industry-integrated NSQF-aligned vocational diploma in Automobile sector.",
  },
  {
    title: "Short Term Courses",
    duration: "1–24 Months",
    href: "/programs/short-term-courses",
    desc: "26 job-ready courses in machining, welding, CAD/CAM, computers, and more.",
  },
  {
    title: "PMKVY",
    duration: "Flexible",
    href: "/programs/pmkvy",
    desc: "Pradhan Mantri Kaushal Vikas Yojana funded skill development training.",
  },
  {
    title: "DDU-GKY",
    duration: "Flexible",
    href: "/programs/ddugky",
    desc: "Rural youth skilling under Deen Dayal Upadhyaya Grameen Kaushalya Yojana.",
  },
];

type NoticeItem = { text: string; href: string };

const fallbackNotices: NoticeItem[] = [
  {
    text: "Admissions Open 2024-25 — Apply Now for Diploma Programs",
    href: "/admission",
  },
  {
    text: "AICTE Scholarship/Fellowship Schemes — Click here to apply",
    href: "/admission",
  },
  {
    text: "PMKVY 4.0 Short Term Courses Enrollment — Register at the centre",
    href: "/programs",
  },
  {
    text: "Result for Diploma examinations is out — Check your results",
    href: "/notifications",
  },
  {
    text: "Government of Nagaland Directorate of Technical Education — New Notification",
    href: "/notifications",
  },
  {
    text: "AI Future Skills Centre of Excellence inaugurated at NTTC Dimapur",
    href: "/notifications",
  },
  {
    text: "Vocational Training at Rangapahar Military Station — Enrollment Open",
    href: "/programs",
  },
  { text: "NER Tender Notice — NTTC Dimapur Civil Works", href: "/tenders" },
];

function getNoticeLink(title: string): string {
  const lower = title.toLowerCase();
  if (
    lower.includes("admission") ||
    lower.includes("apply") ||
    lower.includes("scholarship") ||
    lower.includes("hostel") ||
    lower.includes("prospectus")
  )
    return "/admission";
  if (
    lower.includes("tender") ||
    lower.includes("bid") ||
    lower.includes("annexure")
  )
    return "/tenders";
  if (
    lower.includes("event") ||
    lower.includes("seminar") ||
    lower.includes("workshop") ||
    lower.includes("inaugurat")
  )
    return "/events";
  if (
    lower.includes("program") ||
    lower.includes("course") ||
    lower.includes("training") ||
    lower.includes("pmkvy") ||
    lower.includes("vocational")
  )
    return "/programs";
  return "/notifications";
}

function NotificationTicker({ items }: { items: NoticeItem[] }) {
  // Duplicate items for seamless infinite loop
  const doubled = [...items, ...items];

  return (
    <div
      className="flex items-stretch overflow-hidden"
      style={{ background: "#0f1e3d" }}
      data-ocid="notice.ticker_bar"
    >
      {/* Label */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-amber-400 flex-shrink-0 z-10">
        <Bell className="w-4 h-4 text-[#0f1e3d]" />
        <span className="text-[#0f1e3d] font-bold text-xs tracking-widest uppercase whitespace-nowrap">
          Latest
        </span>
      </div>

      {/* Scrolling ticker */}
      <div className="flex-1 overflow-hidden flex items-center min-h-[42px] relative">
        <div className="ticker-animate flex items-center gap-0">
          {doubled.map((item, i) => (
            <Link
              key={`ticker-${i < items.length ? "a" : "b"}-${item.text.slice(0, 30)}`}
              to={item.href as any}
              data-ocid={`notice.item.${(i % items.length) + 1}`}
              className="inline-flex items-center gap-2 text-white text-xs font-medium hover:text-amber-300 transition-colors whitespace-nowrap px-6 border-r border-white/10"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
              {item.text}
            </Link>
          ))}
        </div>
      </div>

      {/* View All */}
      <Link
        to="/notifications"
        className="flex items-center gap-1 px-4 py-2.5 text-amber-400 text-xs font-semibold hover:text-amber-300 flex-shrink-0 border-l border-white/10 transition-colors whitespace-nowrap"
      >
        View All <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}

export function HomePage() {
  const { data: news } = usePublishedNews();

  const tickerItems: NoticeItem[] =
    news && news.length > 0
      ? news.map((n) => ({ text: n.title, href: getNoticeLink(n.title) }))
      : fallbackNotices;

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />
      <main>
        <HeroSection />

        {/* Notification Ticker Bar */}
        <NotificationTicker items={tickerItems} />

        {/* Highlights Bar */}
        <div className="bg-white border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
              {highlights.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-center gap-3 py-5 px-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground text-sm">
                      {label}
                    </div>
                    <div className="text-muted-foreground text-xs">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Latest Notifications */}
        {news && news.length > 0 && (
          <section className="py-12 bg-secondary/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-xl text-foreground">
                  Latest Notifications
                </h2>
                <Link
                  to="/notifications"
                  className="text-primary text-sm font-semibold hover:text-accent flex items-center gap-1"
                >
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-2">
                {news.slice(0, 5).map((item, i) => (
                  <div
                    key={item.id}
                    data-ocid={`notifications.item.${i + 1}`}
                    className="flex items-start gap-3 bg-white rounded-lg p-4 shadow-sm border border-border"
                  >
                    <span className="w-2 h-2 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-sm text-foreground">
                        {item.title}
                      </div>
                      {item.content && (
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {item.content}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Programs Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
                Our Programs
              </h2>
              <p className="text-muted-foreground">
                Industry-relevant courses designed to bridge education and
                employment
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPrograms.map((prog, i) => (
                <Link
                  key={prog.href}
                  to={prog.href as any}
                  data-ocid={`programs.item.${i + 1}`}
                  className="group bg-white rounded-xl border border-border shadow-sm hover:shadow-lg hover:border-primary/30 transition-all p-6 flex flex-col"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Monitor className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                      {prog.duration}
                    </span>
                  </div>
                  <h3 className="font-bold text-foreground text-sm mb-2 group-hover:text-primary transition-colors">
                    {prog.title}
                  </h3>
                  <p className="text-muted-foreground text-xs flex-1">
                    {prog.desc}
                  </p>
                  <div className="flex items-center gap-1 text-primary text-xs font-semibold mt-4">
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                to="/programs"
                data-ocid="programs.primary_button"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                View All Programs <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-12 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: "Apply for Admission",
                  href: "/admission",
                  sub: "Enrol in a programme",
                },
                {
                  label: "Download Prospectus",
                  href: "/admission",
                  sub: "Course guide & fees",
                },
                { label: "Contact Us", href: "/contact", sub: "Get in touch" },
                {
                  label: "Accreditation",
                  href: "/accreditation",
                  sub: "Our certifications",
                },
              ].map((ql) => (
                <Link
                  key={ql.href + ql.label}
                  to={ql.href as any}
                  className="bg-white/10 hover:bg-white/20 rounded-xl p-5 transition-colors flex items-center justify-between group"
                >
                  <div>
                    <div className="font-bold text-sm">{ql.label}</div>
                    <div className="text-white/60 text-xs mt-0.5">{ql.sub}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
