import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

export function HostelPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Hostel"
        breadcrumbs={[
          { label: "Admission", href: "/admission" },
          { label: "Hostel" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-md p-8 space-y-6">
          <h2 className="text-2xl font-bold text-navy border-b-2 border-gold pb-3">
            Hostel Facilities
          </h2>
          <div className="text-gray-700 space-y-4 leading-relaxed">
            <p>
              The Hostel at NTTC provides a secure, comfortable and supportive
              living environment designed to facilitate both academic and
              personal growth. Our residential facilities are an integral part
              of the campus experience, offering a conducive atmosphere for
              students to thrive.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy mb-3">
              Items to be brought by the Hosteller
            </h3>
            <ul className="space-y-2">
              {[
                "Pillows",
                "Bedsheets and Blankets",
                "Toiletries",
                "Bucket and Mugs",
                "Lock and Key for the room",
              ].map((item, i) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-gray-700"
                >
                  <span className="w-7 h-7 rounded-full bg-gold/20 text-navy font-bold text-sm flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <img
              src="http://nttcdimapur.org.in/wp-content/uploads/2015/05/hostel-300x225.jpg"
              alt="NTTC Hostel"
              className="rounded-xl shadow-md max-w-sm"
            />
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
