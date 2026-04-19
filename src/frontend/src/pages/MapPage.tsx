import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

export function MapPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Map / Location"
        breadcrumbs={[
          { label: "Admission", href: "/admission" },
          { label: "Map" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-md p-8 space-y-6">
          <h2 className="text-2xl font-bold text-navy border-b-2 border-gold pb-3">
            How to Find Us
          </h2>
          <div className="text-gray-700 space-y-2">
            <p className="font-semibold text-navy text-lg">
              Nagaland Tool Room & Training Centre (NTTC)
            </p>
            <p>Padum Pukhuri Road, Dimapur – 797112</p>
            <p>Nagaland, India</p>
          </div>
          <div className="rounded-xl overflow-hidden border border-gray-200 shadow">
            <iframe
              title="NTTC Dimapur Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3596.1234567890!2d93.7200!3d25.9000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3749f2b5bfb3b7e5%3A0x1a2b3c4d5e6f7a8b!2sNagaland%20Tool%20Room%20%26%20Training%20Centre!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <a
              href="https://maps.google.com/?q=Nagaland+Tool+Room+Training+Centre+Dimapur"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 font-semibold hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
