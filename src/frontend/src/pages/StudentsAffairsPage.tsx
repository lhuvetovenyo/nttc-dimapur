import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

export function StudentsAffairsPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Students Affairs & Awards"
        breadcrumbs={[
          { label: "Admission", href: "/admission" },
          { label: "Students Affairs & Awards" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-md p-8 space-y-6">
          <h2 className="text-2xl font-bold text-navy border-b-2 border-gold pb-3">
            Students Affairs & Awards
          </h2>
          <div className="space-y-6">
            <div className="p-5 bg-amber-50 rounded-xl border border-gold/30">
              <h3 className="text-xl font-bold text-navy mb-2">
                a. Attendance Award
              </h3>
              <p className="text-gray-700">
                This award is given to those students (monthly) on maintaining
                attendance of 90% and above.
              </p>
            </div>
            <div className="p-5 bg-blue-50 rounded-xl border border-blue-200">
              <h3 className="text-xl font-bold text-navy mb-2">
                b. Meritorious Award
              </h3>
              <p className="text-gray-700">
                This award is given to Top 3 students who secure the highest
                marks (aggregate) in the last qualifying Semester Examination.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
