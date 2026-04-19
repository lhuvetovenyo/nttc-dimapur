import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

export function ProspectusPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Prospectus"
        breadcrumbs={[
          { label: "Admission", href: "/admission" },
          { label: "Prospectus" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-md p-8 space-y-6">
          <h2 className="text-2xl font-bold text-navy border-b-2 border-gold pb-3">
            Prospectus / Brochures
          </h2>
          <p className="text-gray-600">
            Download the latest brochures and prospectus for NTTC Dimapur
            programs below.
          </p>
          <ul className="space-y-4">
            <li>
              <a
                href="http://nttcdimapur.org.in/wp-content/uploads/2026/03/brochure-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 rounded-lg border border-navy/20 hover:border-gold hover:bg-gold/5 transition-colors group"
              >
                <span className="text-2xl mt-0.5">📄</span>
                <span className="text-navy font-semibold group-hover:text-gold transition-colors">
                  Brochure: Diploma in Mechanical Engineering and Diploma in
                  Computer Science & Engineering
                </span>
              </a>
            </li>
            <li>
              <a
                href="http://nttcdimapur.org.in/wp-content/uploads/2025/05/2025-Diploma-Vocational.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 rounded-lg border border-navy/20 hover:border-gold hover:bg-gold/5 transition-colors group"
              >
                <span className="text-2xl mt-0.5">📄</span>
                <span className="text-navy font-semibold group-hover:text-gold transition-colors">
                  Brochure: Diploma Vocational (D.Voc) in Automobile
                </span>
              </a>
            </li>
            <li>
              <a
                href="http://nttcdimapur.org.in/wp-content/uploads/2025/06/CENTER-OF-EXCELLENCE-June-2025-1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 rounded-lg border border-navy/20 hover:border-gold hover:bg-gold/5 transition-colors group"
              >
                <span className="text-2xl mt-0.5">📄</span>
                <span className="text-navy font-semibold group-hover:text-gold transition-colors">
                  Center of Excellence Industry 4.0
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </PublicLayout>
  );
}
