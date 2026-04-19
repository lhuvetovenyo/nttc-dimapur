import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

export function ScholarshipPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Scholarship"
        breadcrumbs={[
          { label: "Admission", href: "/admission" },
          { label: "Scholarship" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-md p-8 space-y-6">
          <h2 className="text-2xl font-bold text-navy border-b-2 border-gold pb-3">
            Scholarship & Incentives
          </h2>
          <div className="text-gray-700 space-y-4 leading-relaxed">
            <p>
              Diploma Students of NTTC, Dimapur are eligible for Scholarship
              under State/NSP Scheme.
            </p>
            <p className="font-semibold text-navy">
              N.B. Students from North East states shall apply through their
              respective State Department of Higher & Technical Education.
            </p>
          </div>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <p className="text-blue-800 font-semibold mb-2">
              AICTE Scholarship / Fellowship Schemes
            </p>
            <a
              href="http://elink.aicte-india.org/vtrack?clientid=196766"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              Click here for AICTE Scholarship/Fellowship Schemes →
            </a>
          </div>
          <div className="bg-amber-50 border-l-4 border-gold p-4 rounded">
            <p className="text-navy font-semibold mb-2">
              Government Notification
            </p>
            <a
              href="http://nttcdimapur.org.in/wp-content/uploads/2026/03/Notification.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy underline hover:text-gold"
            >
              Government of Nagaland Directorate of Technical Education –
              Notification (PDF)
            </a>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
