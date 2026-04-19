import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "motion/react";
import type { News } from "../backend.d";

const fallbackNews: News[] = [
  {
    id: "1",
    title: "CityBridge Ranked Among Top 50 Institutions Globally",
    summary:
      "Our institution has achieved a significant milestone, earning recognition in the prestigious QS World University Rankings for the third consecutive year.",
    content: "",
    published: true,
    imageUrl: "/assets/generated/news-conference.dim_800x500.jpg",
    timestamp: BigInt(Date.now()),
  },
  {
    id: "2",
    title: "New Research Library Opens Its Doors to Students",
    summary:
      "The state-of-the-art Meridian Research Library now offers 24/7 access to over 2 million digital resources, dedicated study pods, and collaborative innovation spaces.",
    content: "",
    published: true,
    imageUrl: "/assets/generated/news-library.dim_800x500.jpg",
    timestamp: BigInt(Date.now() - 86400000 * 5),
  },
  {
    id: "3",
    title: "Class of 2025 Graduation Ceremony Celebrates 3,000 Graduates",
    summary:
      "This year's commencement ceremony was a landmark event, celebrating over 3,000 graduating students across all faculties in a memorable outdoor ceremony.",
    content: "",
    published: true,
    imageUrl: "/assets/generated/news-graduation.dim_800x500.jpg",
    timestamp: BigInt(Date.now() - 86400000 * 12),
  },
];

function formatDate(ts: bigint) {
  return new Date(Number(ts)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function NewsSection({ news }: { news?: News[] }) {
  const data = news && news.length > 0 ? news.slice(0, 3) : fallbackNews;

  return (
    <section id="news" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm font-bold tracking-widest uppercase mb-3">
            Stay Informed
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy">
            Latest News
          </h2>
          <div className="mt-4 h-1 w-20 bg-gold mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {data.map((item, i) => (
            <motion.article
              key={item.id || i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-card rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-all group"
              data-ocid={`news.item.${i + 1}`}
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={item.imageUrl || fallbackNews[i % 3]?.imageUrl || ""}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-xs mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(item.timestamp)}
                </div>
                <h3 className="font-bold text-navy text-lg mb-2 leading-snug line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                  {item.summary}
                </p>
                <span className="text-gold text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read More <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
