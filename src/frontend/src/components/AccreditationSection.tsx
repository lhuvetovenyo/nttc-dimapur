const accreditations = [
  {
    short: "AICTE",
    name: "All India Council for Technical Education",
    status: "Approved",
    color: "bg-blue-50 border-blue-200 text-blue-800",
    dot: "bg-blue-500",
  },
  {
    short: "ISO 9001:2015",
    name: "Quality Management System",
    status: "Certified",
    color: "bg-green-50 border-green-200 text-green-800",
    dot: "bg-green-500",
  },
  {
    short: "NSDC-SSC",
    name: "National Skill Development Corporation",
    status: "Recognised",
    color: "bg-purple-50 border-purple-200 text-purple-800",
    dot: "bg-purple-500",
  },
  {
    short: "SCTE Nagaland",
    name: "State Council of Technical Education, Nagaland",
    status: "Affiliated",
    color: "bg-amber-50 border-amber-200 text-amber-800",
    dot: "bg-amber-500",
  },
  {
    short: "MoLE",
    name: "Ministry of Labour & Employment, Govt. of India",
    status: "Recognised",
    color: "bg-red-50 border-red-200 text-red-800",
    dot: "bg-red-500",
  },
  {
    short: "MoMSME",
    name: "Ministry of MSME, Govt. of India",
    status: "Supported",
    color: "bg-teal-50 border-teal-200 text-teal-800",
    dot: "bg-teal-500",
  },
];

export function AccreditationSection() {
  return (
    <section id="accreditation" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-bold uppercase tracking-widest mb-4">
            Quality Assurance
          </span>
          <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mb-3">
            Accreditation &amp; Affiliation
          </h2>
          <p className="text-muted-foreground text-sm max-w-lg mx-auto">
            NTTC is recognised and approved by all major national technical
            education and skill development bodies.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {accreditations.map((a, i) => (
            <div
              key={a.short}
              data-ocid={`accreditation.item.${i + 1}`}
              className={`rounded-xl border-2 p-6 flex items-start gap-4 ${a.color}`}
            >
              <div
                className={`w-3 h-3 rounded-full flex-shrink-0 mt-1.5 ${a.dot}`}
              />
              <div>
                <div className="font-display font-bold text-lg">{a.short}</div>
                <div className="text-sm opacity-80 leading-snug mb-2">
                  {a.name}
                </div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/60 text-xs font-bold uppercase tracking-wide">
                  {a.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
