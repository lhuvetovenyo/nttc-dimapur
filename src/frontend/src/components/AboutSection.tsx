import { Award, CheckCircle } from "lucide-react";
import type { AboutContent } from "../backend.d";

const DEFAULT_ABOUT = {
  mission:
    "The constant innovation and value creation in the technology has enhanced dramatically in all spheres of life for the development of the society. Key to the success of the development of society is the development of micro & small enterprises which shall improve the employment opportunity through self employment. Tool Room & Training Centre is the best platform for providing common facilities and services to the industries and for development of skilled manpower especially for the development of youth who will be the future entrepreneur for the micro & small scale industries.",
  history:
    "Tool Room is the industrial set-up (common facility centre) where the specialized Tools, Dies, Moulds, Jigs, Fixture are designed and manufactured. These tools are used for mass production for all Plastic components, Aluminium or any casting parts from kitchen utensils to space components, automotive, agriculture & industrial components. NTTC was formally inaugurated on 9th August 2006 by the then Hon'ble Minister Shri Khekiho Zhimomi, Minister for Industries & Commerce, Sericulture and Border Affairs, Govt. of Nagaland.",
  vision:
    "To be the premier technical training institution in the North-East, driving innovation, skill development and entrepreneurship among the youth of Nagaland and the region.",
};

const badges = [
  "ISO 9001:2015 Certified",
  "AICTE Approved",
  "State Council of Technical Education, Nagaland",
  "Ministry of MSME Recognised",
];

interface Props {
  about?: AboutContent;
}

export function AboutSection({ about }: Props) {
  const data = about ?? DEFAULT_ABOUT;

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-bold uppercase tracking-widest mb-4">
            A Govt. of Nagaland Society
          </span>
          <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mb-3">
            About NTTC
          </h2>
          <p className="text-muted-foreground text-sm">
            Registered with the Govt. of Nagaland vide No. H/RS 3873 Dt.
            2/11/2004
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: text */}
          <div className="space-y-6">
            <div>
              <h3 className="font-display font-bold text-navy text-xl mb-3">
                NTTC Preamble
              </h3>
              <p className="text-foreground/80 leading-relaxed text-sm">
                {data.mission}
              </p>
            </div>
            <div>
              <h3 className="font-display font-bold text-navy text-xl mb-3">
                NTTC As A Tool Room
              </h3>
              <p className="text-foreground/80 leading-relaxed text-sm">
                {data.history}
              </p>
            </div>
          </div>

          {/* Right: image + badges */}
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/assets/generated/nttc-hero-2.dim_1200x400.jpg"
                alt="NTTC Campus"
                className="w-full h-64 object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(15,30,61,0.6) 0%, transparent 60%)",
                }}
              />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-gold" />
                  <span className="text-white font-semibold text-sm">
                    Inaugurated 9th August 2006
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display font-bold text-navy text-lg mb-4">
                Our Vision
              </h3>
              <p className="text-foreground/80 text-sm leading-relaxed mb-5">
                {data.vision}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {badges.map((b) => (
                <div
                  key={b}
                  className="flex items-start gap-2.5 bg-navy/5 rounded-lg px-4 py-3 border border-navy/10"
                >
                  <CheckCircle className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-navy text-xs font-semibold leading-snug">
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
