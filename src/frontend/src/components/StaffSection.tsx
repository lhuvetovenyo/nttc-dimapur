import { Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";
import type { Staff } from "../backend.d";

const fallbackStaff: Staff[] = [
  {
    name: "Dr. Richard Harmon",
    role: "President & Chancellor",
    department: "Administration",
    bio: "Dr. Harmon brings 30 years of academic leadership and has transformed CityBridge into a globally recognized institution.",
    photoUrl: "/assets/generated/staff-president.dim_400x400.jpg",
    order: BigInt(1),
  },
  {
    name: "Prof. Angela Torres",
    role: "Vice President, Academic Affairs",
    department: "Academic",
    bio: "Prof. Torres oversees curriculum development and faculty excellence across all faculties.",
    photoUrl: "/assets/generated/staff-vp.dim_400x400.jpg",
    order: BigInt(2),
  },
  {
    name: "Dr. Marcus Chen",
    role: "Dean of Sciences",
    department: "Faculty of Sciences",
    bio: "A renowned physicist, Dr. Chen leads research initiatives and has secured over $40M in grants.",
    photoUrl: "/assets/generated/staff-dean.dim_400x400.jpg",
    order: BigInt(3),
  },
  {
    name: "Dr. Priya Sharma",
    role: "Director of Research",
    department: "Research & Innovation",
    bio: "Dr. Sharma leads CityBridge's innovation hub, partnering with global industry leaders.",
    photoUrl: "/assets/generated/staff-research.dim_400x400.jpg",
    order: BigInt(4),
  },
];

export function StaffSection({ staff }: { staff?: Staff[] }) {
  const data = staff && staff.length > 0 ? staff : fallbackStaff;
  const sorted = [...data].sort((a, b) => Number(a.order) - Number(b.order));

  return (
    <section id="staff" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm font-bold tracking-widest uppercase mb-3">
            Our People
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy">
            Meet Our Staff
          </h2>
          <div className="mt-4 h-1 w-20 bg-gold mx-auto rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {sorted.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all group text-center"
              data-ocid={`staff.item.${i + 1}`}
            >
              <div className="relative">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.photoUrl || ""}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                  <div className="flex gap-3">
                    <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Linkedin className="w-4 h-4 text-white" />
                    </span>
                    <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Mail className="w-4 h-4 text-white" />
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-navy text-base">{member.name}</h3>
                <p className="text-gold text-xs font-semibold mt-1">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  {member.department}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
