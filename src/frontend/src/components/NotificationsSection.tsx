import { Bell, ExternalLink } from "lucide-react";
import type { News } from "../backend.d";

const DEFAULT_NEWS: News[] = [
  {
    id: "1",
    title:
      "Government of Nagaland Directorate of Technical Education — New Notification",
    content: "",
    summary: "",
    published: true,
    imageUrl: "",
    timestamp: BigInt(Date.now()),
  },
  {
    id: "2",
    title: "AICTE Scholarship/Fellowship Schemes — Click here to apply",
    content: "",
    summary: "",
    published: true,
    imageUrl: "",
    timestamp: BigInt(Date.now()),
  },
  {
    id: "3",
    title: "Admissions Open 2024-25 — Apply Now for Diploma Programs",
    content: "",
    summary: "",
    published: true,
    imageUrl: "",
    timestamp: BigInt(Date.now()),
  },
  {
    id: "4",
    title: "PMKVY 4.0 Short Term Courses Enrollment — Register at the centre",
    content: "",
    summary: "",
    published: true,
    imageUrl: "",
    timestamp: BigInt(Date.now()),
  },
];

interface Props {
  news?: News[];
}

export function NotificationsSection({ news }: Props) {
  const items = news && news.length > 0 ? news : DEFAULT_NEWS;

  return (
    <section id="notifications" className="bg-navy">
      {/* Ticker */}
      <div className="flex items-center overflow-hidden border-b border-white/10">
        <div className="flex-shrink-0 bg-gold text-navy font-bold text-xs uppercase tracking-widest px-5 py-2.5 flex items-center gap-2 z-10">
          <Bell className="w-3.5 h-3.5" />
          <span>Notices</span>
        </div>
        <div className="flex-1 overflow-hidden relative py-2.5">
          <div className="ticker-animate inline-flex gap-16 text-white/85 text-xs">
            {items.map((n) => (
              <span key={n.id} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-gold inline-block" />
                {n.title}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-8 w-1 rounded-full bg-gold" />
          <h2 className="font-display font-bold text-white text-2xl md:text-3xl">
            Notifications & Announcements
          </h2>
        </div>
        <div className="grid gap-3">
          {items.map((n, i) => (
            <div
              key={n.id}
              data-ocid={`notifications.item.${i + 1}`}
              className="flex items-start gap-4 bg-white/8 hover:bg-white/12 border border-white/10 rounded-lg px-5 py-4 transition-colors group cursor-pointer"
            >
              <div className="flex-shrink-0 w-2 h-2 rounded-full bg-gold mt-1.5" />
              <span className="text-white/90 text-sm leading-relaxed flex-1">
                {n.title}
              </span>
              <ExternalLink className="w-4 h-4 text-white/30 group-hover:text-gold transition-colors flex-shrink-0 mt-0.5" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
