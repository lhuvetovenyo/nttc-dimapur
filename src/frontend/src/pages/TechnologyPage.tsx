import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const machines = [
  {
    category: "Hi-Tech CNC Machines",
    items: [
      "CNC Turning Centre (Lathe)",
      "CNC Milling Machine (VMC)",
      "CNC Wire-Cut EDM (WEDM)",
      "CNC EDM (Die Sinking)",
      "Jig Grinding Machine",
      "CAD/CAM Workstations",
    ],
  },
  {
    category: "Conventional Machines",
    items: [
      "Lathe Machines (various sizes)",
      "Universal Milling Machine",
      "Surface Grinding Machine",
      "Cylindrical Grinding Machine",
      "Radial Drilling Machine",
      "Shaper Machine",
    ],
  },
  {
    category: "Special Process Machines",
    items: [
      "Injection Moulding Machines",
      "Heat Treatment Furnaces",
      "Profile Projector",
      "Hardness Testing Machine",
      "MIG Welding Equipment",
      "Arc Welding Transformers",
    ],
  },
];

export function TechnologyPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Technology Development"
        breadcrumbs={[{ label: "Technology Development" }]}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Intro */}
        <section className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h2 className="font-display font-bold text-xl text-foreground mb-3">
            Tool Room Technology
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-3">
            NTTC houses a state-of-the-art Tool Room equipped with a
            comprehensive range of conventional and hi-tech CNC machines. As a
            common facility centre, the tool room is available to industries
            across the Northeast for precision component manufacturing, tooling,
            and prototyping services.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The tool room specialises in designing and manufacturing Jigs,
            Fixtures, Dies, Moulds, Press Tools, and Precision Components for
            various industries including automotive, plastics, agriculture, and
            consumer goods.
          </p>
        </section>

        {/* Rural Technology */}
        <section className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h2 className="font-display font-bold text-xl text-foreground mb-3">
            Rural Technology Development
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-3">
            NTTC plays a key role in rural technology development by providing
            common facilities to micro and small enterprises in the Northeast.
            The tool room acts as a technology hub where small industry clusters
            can access precision manufacturing capabilities they cannot afford
            individually.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mt-4">
            {[
              {
                title: "Cluster Development",
                desc: "Supporting MSMEs through shared manufacturing facilities and technology access.",
              },
              {
                title: "Entrepreneurship",
                desc: "Technology incubation cell assists youth entrepreneurs in product development.",
              },
              {
                title: "Self-Employment",
                desc: "Plastic processing and fabrication units enable self-employment opportunities.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-secondary/30 rounded-lg p-4">
                <div className="font-bold text-sm text-foreground mb-1">
                  {item.title}
                </div>
                <div className="text-muted-foreground text-xs">{item.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Machine List */}
        <section>
          <h2 className="font-display font-bold text-xl text-foreground mb-5">
            Machine &amp; Equipment List
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {machines.map((cat) => (
              <div
                key={cat.category}
                className="bg-white rounded-xl border border-border shadow-sm p-5"
              >
                <h3
                  className="font-bold text-sm text-white px-3 py-2 rounded-lg mb-4 -mx-1"
                  style={{
                    background: "linear-gradient(135deg, #0f1e3d, #162d55)",
                  }}
                >
                  {cat.category}
                </h3>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CAD/CAM */}
        <section className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h2 className="font-display font-bold text-xl text-foreground mb-3">
            CAD/CAM &amp; Software
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            The Design &amp; CAM department uses industry-leading software to
            develop precision designs and generate CNC programmes directly from
            3D models.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              "AutoCAD 2D/3D",
              "Pro-E / Creo 1.0",
              "CATIA V5 R20",
              "Mastercam (CAM)",
              "SolidWorks",
              "CNC Simulation",
              "ERP (Production)",
              "MS Project",
            ].map((sw) => (
              <div
                key={sw}
                className="bg-primary/5 border border-primary/20 rounded-lg p-3 text-center text-sm font-semibold text-primary"
              >
                {sw}
              </div>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
