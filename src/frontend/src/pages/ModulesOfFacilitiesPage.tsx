import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const modules = [
  {
    num: "i",
    title: "GENERAL MACHINE SHOP",
    desc: "Equipped with conventional machines including Lathe machines, Milling machines, Drilling machines, Grinding machines, Shaper machines, and complete Bench fitting tools set. These provide foundational machining skills essential for all engineering students.",
  },
  {
    num: "ii",
    title: "HI-TECH MACHINE SHOP",
    desc: "Features state-of-the-art CAD/CAM workstations, CNC (Computer Numerical Control) machines for precision machining, and various non-conventional machining equipment. Students gain exposure to modern manufacturing technologies.",
  },
  {
    num: "iii",
    title: "PLASTIC PROCESSING",
    desc: "Houses injection moulding machines of various capacities. This facility offers self-employment opportunities in plastic component manufacturing, enabling students to explore entrepreneurship in plastic processing.",
  },
  {
    num: "iv",
    title: "INSPECTION & TESTING CELL",
    desc: "Equipped with Microscopes, Profile projector, Hardness testing machine, Vernier caliper, Vernier micrometer, Vernier height gauge, and Bore gauge. Ensures quality control and precision measurement capabilities.",
  },
  {
    num: "v",
    title: "HEAT-TREATMENT PLANT",
    desc: "Contains two furnaces capable of performing hardening, tempering, normalizing, and annealing processes. Essential for understanding material properties and industrial heat treatment techniques.",
  },
  {
    num: "vi",
    title: "COMPUTER LAB",
    desc: "Equipped with servers, workstations, PCs, plotter, and printers. Features hi-end software for design and machining including AutoCAD, Pro-E (Creo), CATIA V5, and other industry-standard applications.",
  },
  {
    num: "vii",
    title: "METAL FABRICATION SHOP",
    desc: "Houses electric welding transformers, MIG welding equipment, Gas welding & cutting units, and complete sheet metal tools. Provides practical training in metal joining and fabrication techniques.",
  },
  {
    num: "viii",
    title: "MARKETING CELL",
    desc: "Dedicated to marketing of technical services, products, and sponsorship courses. Operates in an IT environment to promote NTTC services to industries, entrepreneurs, and government departments.",
  },
  {
    num: "ix",
    title: "PLACEMENT CELL",
    desc: "Maintains records & biodata of diploma graduates. Facilitates job arrangements, organises campus interviews, and coordinates On-the-Job Training (OJT) opportunities with partner industries.",
  },
  {
    num: "x",
    title: "TECHNOLOGICAL INCUBATION CELL",
    desc: "Provides technical supports for ideas formation and development. Assists aspiring entrepreneurs in converting innovative ideas into viable business projects through mentoring and technical guidance.",
  },
];

export function ModulesOfFacilitiesPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Modules of Facilities"
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Modules of Facilities" },
        ]}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6 mb-8">
          <h2 className="font-display font-bold text-xl text-foreground mb-3">
            Tool Room Facilities
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-3">
            Tool Room is the industrial set-up (common facility centre) where
            specialized Tools, Dies, Moulds, Jigs, and Fixtures are designed and
            manufactured. NTTC is a state-of-the-art centre equipped with a
            comprehensive range of modern machinery and training facilities.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The centre houses conventional and hi-tech machines, computer labs
            with industry-standard software, plastic processing equipment, metal
            fabrication facilities, heat treatment plants, and specialized cells
            for inspection, placement, and technology incubation.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {modules.map((mod) => (
            <div
              key={mod.num}
              className="bg-white rounded-xl border border-border shadow-sm hover:border-primary/30 hover:shadow-md transition-all p-5"
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0 uppercase"
                  style={{
                    background: "linear-gradient(135deg, #0f1e3d, #162d55)",
                  }}
                >
                  {mod.num}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {mod.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
