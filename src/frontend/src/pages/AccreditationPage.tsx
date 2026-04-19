import { Award, CheckCircle2 } from "lucide-react";
import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const accreditations = [
  {
    title: "ISO 9001:2015 Certified",
    body: "Bureau Veritas / TUV",
    desc: "NTTC holds ISO 9001:2015 certification for Quality Management System (QMS), demonstrating our commitment to consistent quality in training and tool room services.",
    color: "#0f1e3d",
  },
  {
    title: "AICTE Approved",
    body: "All India Council for Technical Education, New Delhi",
    desc: "Our Diploma programmes in Mechanical Engineering and Computer Science & Engineering are duly approved by AICTE, New Delhi, the apex body for technical education in India.",
    color: "#162d55",
  },
  {
    title: "NSDC-SSC Partner",
    body: "National Skill Development Corporation",
    desc: "NTTC is a recognised Training Partner of NSDC and affiliated Sector Skill Councils (SSCs) for delivery of PMKVY and other national skill development programmes.",
    color: "#1a3567",
  },
  {
    title: "Affiliated to SCTE Nagaland",
    body: "State Council of Technical Education, Nagaland",
    desc: "All diploma programmes at NTTC are affiliated to the State Council of Technical Education (SCTE), Nagaland for curriculum, examination, and certification purposes.",
    color: "#0f1e3d",
  },
  {
    title: "Recognised by Govt. of Nagaland",
    body: "Government of Nagaland, Department of Industries & Commerce",
    desc: "NTTC is registered and recognised by the Government of Nagaland vide No. H/RS 3873 Dt. 2/11/2004 under the Registration of Societies Act 1860.",
    color: "#162d55",
  },
  {
    title: "Ministry of Labour & Employment",
    body: "Government of India",
    desc: "NTTC is recognised by the Ministry of Labour & Employment, Government of India for skill development and vocational training activities.",
    color: "#1a3567",
  },
  {
    title: "Ministry of MSME",
    body: "Ministry of Micro, Small & Medium Enterprises, Govt. of India",
    desc: "NTTC was established with support from the Ministry of MSME and continues to function as a common facility centre for micro and small industries in the Northeast region.",
    color: "#0f1e3d",
  },
];

export function AccreditationPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Accreditation & Affiliation"
        breadcrumbs={[{ label: "Accreditation & Affiliation" }]}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6 mb-10">
          <div className="flex items-start gap-3">
            <Award className="w-8 h-8 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display font-bold text-xl text-foreground mb-2">
                Our Credentials
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Nagaland Tool Room &amp; Training Centre (NTTC) holds multiple
                accreditations and recognitions from national and state bodies,
                affirming our commitment to quality technical education and
                skill development.
              </p>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {accreditations.map((acc, i) => (
            <div
              key={acc.title}
              data-ocid={`accreditation.item.${i + 1}`}
              className="bg-white rounded-xl border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all overflow-hidden"
            >
              <div className="h-1.5" style={{ background: acc.color }} />
              <div className="p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                    style={{ color: acc.color }}
                  />
                  <div>
                    <h3 className="font-bold text-base text-foreground">
                      {acc.title}
                    </h3>
                    <div className="text-xs text-muted-foreground font-medium mt-0.5 mb-3">
                      {acc.body}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {acc.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
