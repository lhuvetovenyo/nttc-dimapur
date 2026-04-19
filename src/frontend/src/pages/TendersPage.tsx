import { Calendar, FileText, Phone } from "lucide-react";
import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const tenders = [
  {
    id: 1,
    title: "NER Tender Document",
    description:
      "North East Region Tender Document for NTTC Dimapur. Includes all terms and conditions for the procurement process.",
    date: "2024",
    status: "Active",
    documents: [
      "NER Tender Document (Main)",
      "Annexure I – Schedule of Requirements",
      "Annexure II – Technical Specifications",
      "Annexure III – General Conditions of Contract",
      "Annexure IV – Special Conditions of Contract",
      "Annexure V – Contract Form",
      "Financial Bid Format",
    ],
  },
];

export function TendersPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Tenders"
        breadcrumbs={[
          { label: "Press Release", href: "/notifications" },
          { label: "Tenders" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-sm text-amber-800">
          <strong>Note:</strong> Tender documents are available for collection
          at the NTTC office. For the latest tender notices, please contact us
          directly or visit the office during working hours.
        </div>

        <div className="space-y-6">
          {tenders.map((tender) => (
            <div
              key={tender.id}
              className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden"
            >
              {/* Header */}
              <div className="bg-navy p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FileText className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {tender.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="w-3.5 h-3.5 text-white/50" />
                      <span className="text-white/60 text-xs">
                        {tender.date}
                      </span>
                    </div>
                  </div>
                </div>
                <span className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-200 border border-green-400/30">
                  {tender.status}
                </span>
              </div>

              {/* Body */}
              <div className="p-5">
                <p className="text-sm text-gray-600 mb-4">
                  {tender.description}
                </p>

                <h4 className="font-semibold text-navy text-sm mb-3">
                  Tender Documents Available:
                </h4>
                <ul className="space-y-2">
                  {tender.documents.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100"
                    >
                      <FileText className="w-4 h-4 text-navy/50 flex-shrink-0" />
                      <span className="text-sm text-navy font-medium">
                        {doc}
                      </span>
                      <span className="ml-auto text-xs text-gray-400 italic">
                        Available at office
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Contact for tenders */}
        <div className="mt-10 bg-navy/5 border border-navy/15 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-navy/10 flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-navy" />
            </div>
            <div>
              <h3 className="font-bold text-navy text-base mb-1">
                Contact for Tender Enquiries
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                To obtain tender documents or submit enquiries, please contact
                the NTTC office directly:
              </p>
              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-semibold text-navy">Address:</span>{" "}
                  Nagaland Tool Room &amp; Training Centre, Industrial Estate,
                  Dimapur – 797112, Nagaland
                </p>
                <p>
                  <span className="font-semibold text-navy">Phone:</span>{" "}
                  0386-2230940 / 2234093
                </p>
                <p>
                  <span className="font-semibold text-navy">Email:</span>{" "}
                  nttcdimapur@gmail.com
                </p>
                <p>
                  <span className="font-semibold text-navy">Office Hours:</span>{" "}
                  Monday – Friday, 9:30 AM – 5:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
