import { Clock, FileText, Mail, MapPin, Phone } from "lucide-react";
import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const forms = [
  {
    icon: "🎓",
    title: "Application Form – 3-Year Diploma Program",
    description:
      "For Diploma in Mechanical Engineering and Diploma in Computer Science & Engineering (3-year full-time programs). Intake for academic year 2026-27.",
  },
  {
    icon: "📋",
    title: "Application Form – Diploma Vocational (D.Voc)",
    description:
      "For the Diploma Vocational program in partnership with NSDC. Available for eligible candidates meeting the D.Voc admission criteria.",
  },
  {
    icon: "💼",
    title: "Application Form – Short Term Courses",
    description:
      "For any of the 26 short-term skill development courses offered at NTTC. Duration ranges from 15 days to 6 months.",
  },
  {
    icon: "🚀",
    title: "Startup Nagaland Application Form",
    description:
      "For candidates interested in the Startup Nagaland initiative, providing entrepreneurship and startup mentoring support.",
  },
  {
    icon: "🏅",
    title: "PMKVY / DDU-GKY Enrollment Form",
    description:
      "For skill training programs under Pradhan Mantri Kaushal Vikas Yojana (PMKVY) and Deen Dayal Upadhyaya Grameen Kaushalya Yojana (DDU-GKY).",
  },
];

export function ApplicationFormsPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Application Forms"
        breadcrumbs={[
          { label: "Admission", href: "/admission" },
          { label: "Application Forms" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8">
          <h3 className="font-bold text-blue-900 mb-1">
            How to Obtain Application Forms
          </h3>
          <p className="text-sm text-blue-800">
            Application forms are available in person at the NTTC Admissions
            Office. You can collect a form during office hours or submit a
            written request by post. Forms are issued free of charge.
          </p>
        </div>

        {/* Forms List */}
        <div className="space-y-4 mb-10">
          <h2 className="text-xl font-bold text-navy border-b-2 border-gold pb-3">
            Available Application Forms
          </h2>
          {forms.map((form) => (
            <div
              key={form.title}
              className="flex items-start gap-4 p-5 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-3xl flex-shrink-0 mt-0.5">{form.icon}</span>
              <div>
                <h3 className="font-semibold text-navy text-base mb-1">
                  {form.title}
                </h3>
                <p className="text-sm text-gray-600">{form.description}</p>
              </div>
              <div className="ml-auto flex-shrink-0">
                <span className="text-xs text-gray-400 italic whitespace-nowrap">
                  Collect at office
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Information */}
        <div className="bg-navy/5 border border-navy/15 rounded-2xl p-6">
          <h3 className="font-bold text-navy text-base mb-4 flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Admissions Office – NTTC Dimapur
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-navy/50 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-navy block">Address</span>
                <span className="text-gray-600">
                  Industrial Estate, Dimapur – 797112, Nagaland
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-navy/50 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-navy block">Phone</span>
                <span className="text-gray-600">0386-2230940 / 2234093</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-navy/50 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-navy block">Email</span>
                <span className="text-gray-600">nttcdimapur@gmail.com</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-navy/50 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-navy block">
                  Office Hours
                </span>
                <span className="text-gray-600">
                  Monday – Friday, 9:30 AM – 5:00 PM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Note */}
        <div className="mt-6 p-4 bg-gold/10 border border-gold/30 rounded-xl text-sm text-navy">
          <strong>Note:</strong> Admission to NTTC programs is subject to
          eligibility criteria as specified in the Prospectus. Please ensure you
          read the Prospectus before collecting an application form. Visit the{" "}
          <a
            href="/admission/prospectus"
            className="underline font-semibold hover:text-gold transition-colors"
          >
            Prospectus page
          </a>{" "}
          for full details.
        </div>
      </div>
    </PublicLayout>
  );
}
