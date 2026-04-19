import { Cpu, Layers, Settings, Zap } from "lucide-react";

const facilities = [
  "CAD/CAM Software",
  "CNC Millings",
  "CNC EDM",
  "CNC WEDM",
  "Jig Grinding",
  "Injection Moulding Machines",
  "Heat Treatment Units",
  "Precision Measuring Instruments",
];

const areas = [
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Rural Technology",
    text: "NTTC focuses on developing and promoting rural-based technologies to empower local communities and entrepreneurs in Nagaland. Our rural technology programs bridge the gap between modern technical expertise and grassroots development needs.",
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "Tool Room Services",
    text: "We offer precision tool, die and mould manufacturing services for industries. Our CNC machining capabilities enable production of complex components for automotive, agriculture, and industrial applications.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Innovation Hub",
    text: "NTTC serves as the technology innovation hub for North-East India, providing prototyping support, product development assistance, and technical consultancy to MSMEs.",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Common Facility Centre",
    text: "As a Government of India supported Common Facility Centre under Ministry of MSME, we provide subsidised access to advanced machinery for local micro and small enterprises.",
  },
];

export function TechnologySection() {
  return (
    <section id="technology" className="py-20 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full border border-gold/40 text-gold text-xs font-bold uppercase tracking-widest mb-4">
            Technical Excellence
          </span>
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl mb-3">
            Technology Development
          </h2>
          <p className="text-white/60 text-sm max-w-xl mx-auto">
            State-of-the-art infrastructure enabling precision manufacturing,
            R&amp;D and skill development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {areas.map((a) => (
            <div
              key={a.title}
              className="bg-white/6 hover:bg-white/10 border border-white/10 rounded-xl p-6 flex gap-4 transition-colors"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold/15 text-gold flex items-center justify-center">
                {a.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-lg mb-2">
                  {a.title}
                </h3>
                <p className="text-white/65 text-sm leading-relaxed">
                  {a.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Facilities */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <h3 className="font-display font-bold text-white text-xl mb-6 text-center">
            Our Facilities &amp; Equipment
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {facilities.map((f) => (
              <div
                key={f}
                className="bg-white/8 border border-white/10 rounded-lg px-4 py-3 text-center"
              >
                <span className="text-white/90 text-xs font-semibold">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
