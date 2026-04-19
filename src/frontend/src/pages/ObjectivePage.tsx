import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const objectives = [
  "To design & manufacture of jigs & fixtures, press tools, gauges, dies, moulds, die-casting dies, precision components, etc.",
  "Imparting specialized job oriented training programme to bridge the gap between education and employment.",
  "Creation of adequate employment and self-employment opportunities for the youth.",
  "Improvement of small scale industries by providing common facilities.",
  "To work as a nucleus centre for providing consultancy services.",
  "Multi-sector services to the industries and entrepreneurs for the industrial growth in the NE Region.",
  "Integration of manufacturing & tooling technology.",
  "Multi-Skill development programmers for rural development.",
];

export function ObjectivePage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Objectives"
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Objectives" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6 mb-8">
          <h2 className="font-display font-bold text-xl text-foreground mb-3">
            Our Objectives
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            NTTC was established with a clear mandate to serve both industry and
            the youth of Nagaland. Our eight core objectives guide every
            programme and service we offer.
          </p>
        </div>
        <ol className="space-y-4">
          {objectives.map((obj) => (
            <li
              key={obj}
              className="flex items-start gap-4 bg-white rounded-xl border border-border shadow-sm p-5 hover:border-primary/30 transition-colors"
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #0f1e3d, #162d55)",
                }}
              >
                {objectives.indexOf(obj) + 1}
              </div>
              <p className="text-foreground text-sm leading-relaxed pt-1.5">
                {obj}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </PublicLayout>
  );
}
