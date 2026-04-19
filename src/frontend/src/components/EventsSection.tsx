import { Clock, MapPin } from "lucide-react";
import { motion } from "motion/react";
import type { Event } from "../backend.d";

const fallbackEvents: Event[] = [
  {
    id: "1",
    title: "Annual Research Symposium 2026",
    description:
      "Join faculty and graduate students presenting breakthrough research across disciplines. Open to all students and the public.",
    location: "Main Auditorium, Building A",
    timestamp: BigInt(new Date("2026-04-15").getTime()),
    published: true,
  },
  {
    id: "2",
    title: "Open House & Campus Tour",
    description:
      "Prospective students and families are invited to explore our campus, meet faculty, and learn about admissions.",
    location: "Welcome Center, North Campus",
    timestamp: BigInt(new Date("2026-04-22").getTime()),
    published: true,
  },
  {
    id: "3",
    title: "International Culture Festival",
    description:
      "Celebrate diversity with food, performances, and exhibits from students representing over 60 nations.",
    location: "Campus Lawn & Community Hall",
    timestamp: BigInt(new Date("2026-05-08").getTime()),
    published: true,
  },
  {
    id: "4",
    title: "Leadership & Career Summit",
    description:
      "Connect with industry leaders, alumni, and career advisors. Includes workshops, panels, and networking sessions.",
    location: "Business School, Rooms 101-105",
    timestamp: BigInt(new Date("2026-05-20").getTime()),
    published: true,
  },
];

function formatEventDate(ts: bigint) {
  const d = new Date(Number(ts));
  return {
    month: d.toLocaleString("en-US", { month: "short" }).toUpperCase(),
    day: d.getDate().toString(),
  };
}

export function EventsSection({ events }: { events?: Event[] }) {
  const data = events && events.length > 0 ? events : fallbackEvents;

  return (
    <section id="events" className="py-24" style={{ background: "#F4F6F8" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm font-bold tracking-widest uppercase mb-3">
            Mark Your Calendar
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy">
            Upcoming Events
          </h2>
          <div className="mt-4 h-1 w-20 bg-gold mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {data.map((event, i) => {
            const { month, day } = formatEventDate(event.timestamp);
            return (
              <motion.div
                key={event.id || i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card rounded-xl border border-border p-5 flex gap-5 items-start hover:shadow-md transition-shadow group"
                data-ocid={`events.item.${i + 1}`}
              >
                {/* Date badge */}
                <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-navy flex flex-col items-center justify-center">
                  <span className="text-gold text-xs font-bold tracking-wider">
                    {month}
                  </span>
                  <span className="text-white text-2xl font-bold leading-none">
                    {day}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-navy text-lg mb-1 group-hover:text-gold transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                    {event.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gold" />
                      {event.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
