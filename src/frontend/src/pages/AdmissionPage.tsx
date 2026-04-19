import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEffect, useState } from "react";
import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const admissionSteps = [
  "Collect the application form from the NTTC office or download from the website.",
  "Fill in the application form completely and attach required documents.",
  "Submit the filled form along with attested copies of certificates.",
  "Appear for the interview/selection process on the specified date.",
  "Pay the admission fee upon selection and receive confirmation.",
];

const documents = [
  "Class X / XII Mark Sheet (original + attested copy)",
  "Date of Birth Certificate",
  "Caste/Tribe Certificate (if applicable)",
  "Residential Certificate / ILP",
  "Character Certificate from last institution",
  "Migration Certificate (if from another Board)",
  "2 Passport-size photographs",
  "Aadhar Card (original + copy)",
];

const hashToTab: Record<string, string> = {
  "#prospectus": "prospectus",
  "#forms": "forms",
  "#scholarship": "scholarship",
  "#hostel": "hostel",
  "#affairs": "affairs",
  "#map": "map",
  "#fees": "fees",
};

function getTabFromHash() {
  return hashToTab[window.location.hash] ?? "info";
}

export function AdmissionPage() {
  const [activeTab, setActiveTab] = useState(getTabFromHash);

  useEffect(() => {
    const handler = () => setActiveTab(getTabFromHash());
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  return (
    <PublicLayout>
      <PageBanner title="Admission" breadcrumbs={[{ label: "Admission" }]} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="flex flex-wrap h-auto gap-1 mb-8 bg-secondary/50 p-1 rounded-lg">
            {[
              { val: "info", label: "Admission Info" },
              { val: "prospectus", label: "Prospectus" },
              { val: "fees", label: "Fee Structure" },
              { val: "forms", label: "Application Forms" },
              { val: "scholarship", label: "Scholarship" },
              { val: "hostel", label: "Hostel" },
              { val: "affairs", label: "Students Affairs & Awards" },
              { val: "map", label: "Map / Location" },
            ].map((t) => (
              <TabsTrigger key={t.val} value={t.val} className="text-xs">
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Admission Info */}
          <TabsContent value="info">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-border shadow-sm p-6">
                <h2 className="font-display font-bold text-xl text-foreground mb-4">
                  How to Apply
                </h2>
                <ol className="space-y-3">
                  {admissionSteps.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <span
                        className="w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
                        style={{ background: "#0f1e3d" }}
                      >
                        {admissionSteps.indexOf(step) + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-white rounded-xl border border-border shadow-sm p-6">
                <h2 className="font-display font-bold text-xl text-foreground mb-4">
                  Documents Required
                </h2>
                <ul className="space-y-2">
                  {documents.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>

          {/* Prospectus */}
          <TabsContent value="prospectus">
            <div className="bg-white rounded-xl border border-border shadow-sm p-6">
              <h2 className="font-display font-bold text-xl text-foreground mb-4">
                Prospectus
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                The NTTC Prospectus contains detailed information about all
                programmes offered, fee structure, admission procedure, rules
                &amp; regulations, and hostel facilities.
              </p>
              <div className="bg-secondary/30 rounded-lg p-5 text-center">
                <p className="text-muted-foreground text-sm mb-4">
                  For the latest prospectus, please contact the NTTC office
                  directly or visit us during office hours (9:00 AM to 5:00 PM,
                  Monday to Saturday).
                </p>
                <div
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
                  style={{ background: "#0f1e3d" }}
                >
                  Call: 03862-248008 / 09436005766
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Fee Structure */}
          <TabsContent value="fees">
            <div className="bg-white rounded-xl border border-border shadow-sm p-6">
              <h2 className="font-display font-bold text-xl text-foreground mb-2">
                Fee Structure
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                Academic Year 2024–25
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr
                      style={{ background: "#0f1e3d" }}
                      className="text-white"
                    >
                      <th className="text-left px-4 py-3 font-semibold rounded-tl-lg">
                        Programme
                      </th>
                      <th className="text-center px-4 py-3 font-semibold">
                        Admission Fee
                      </th>
                      <th className="text-center px-4 py-3 font-semibold">
                        Tuition Fee
                      </th>
                      <th className="text-center px-4 py-3 font-semibold rounded-tr-lg">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        prog: "Diploma in Mechanical Engineering",
                        admission: "₹5,000",
                        tuition: "₹12,000/yr",
                        total: "₹17,000/yr",
                      },
                      {
                        prog: "Diploma in CS & Engineering",
                        admission: "₹5,000",
                        tuition: "₹12,000/yr",
                        total: "₹17,000/yr",
                      },
                      {
                        prog: "Diploma Vocational (D.Voc)",
                        admission: "₹5,000",
                        tuition: "₹10,000/yr",
                        total: "₹15,000/yr",
                      },
                      {
                        prog: "Short Term Courses (1–6 months)",
                        admission: "—",
                        tuition: "₹2,000–₹5,000",
                        total: "₹2,000–₹5,000",
                      },
                      {
                        prog: "Short Term Courses (6–24 months)",
                        admission: "—",
                        tuition: "₹5,000–₹15,000",
                        total: "₹5,000–₹15,000",
                      },
                      {
                        prog: "PMKVY / DDU-GKY",
                        admission: "Govt. Funded",
                        tuition: "Govt. Funded",
                        total: "No Fee",
                      },
                    ].map((row, i) => (
                      <tr
                        key={row.prog}
                        className={i % 2 === 0 ? "bg-secondary/20" : "bg-white"}
                      >
                        <td className="px-4 py-3 font-medium text-foreground border-b border-border">
                          {row.prog}
                        </td>
                        <td className="px-4 py-3 text-center text-muted-foreground border-b border-border">
                          {row.admission}
                        </td>
                        <td className="px-4 py-3 text-center text-muted-foreground border-b border-border">
                          {row.tuition}
                        </td>
                        <td
                          className="px-4 py-3 text-center font-semibold border-b border-border"
                          style={{ color: "#0f1e3d" }}
                        >
                          {row.total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mt-4 italic">
                * Fees are subject to revision. Please contact the admissions
                office for the latest fee structure.
              </p>
            </div>
          </TabsContent>

          {/* Application Forms */}
          <TabsContent value="forms">
            <div className="bg-white rounded-xl border border-border shadow-sm p-6">
              <h2 className="font-display font-bold text-xl text-foreground mb-4">
                Application Forms
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Application forms for all programmes are available at the NTTC
                office. Forms may also be collected during the admission season
                as notified in local newspapers and the NTTC website.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    prog: "Diploma in Mechanical Engineering",
                    duration: "3 Years",
                  },
                  { prog: "Diploma in CS & Engineering", duration: "3 Years" },
                  { prog: "Diploma Vocational (D.Voc)", duration: "3 Years" },
                  { prog: "Short Term Courses", duration: "1–24 Months" },
                ].map((p) => (
                  <div
                    key={p.prog}
                    className="flex items-center justify-between border border-border rounded-lg p-4"
                  >
                    <div>
                      <div className="font-semibold text-sm text-foreground">
                        {p.prog}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {p.duration}
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-semibold">
                      Available
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Scholarship */}
          <TabsContent value="scholarship">
            <div className="bg-white rounded-xl border border-border shadow-sm p-6">
              <h2 className="font-display font-bold text-xl text-foreground mb-4">
                Scholarship
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Students enrolled at NTTC may be eligible for various state and
                central government scholarships. We encourage all eligible
                students to apply.
              </p>
              <div className="space-y-4">
                {[
                  {
                    name: "AICTE Scholarship/Fellowship Schemes",
                    link: "https://www.aicte-india.org/schemes",
                    desc: "Various scholarships for technically qualified students. Click to visit AICTE website.",
                  },
                  {
                    name: "Govt. of Nagaland Tribal Scholarship",
                    link: "",
                    desc: "Available for students belonging to Scheduled Tribes of Nagaland through the Nagaland Directorate of Tribal Affairs.",
                  },
                  {
                    name: "Post-Matric Scholarship (SC/ST/OBC)",
                    link: "",
                    desc: "Central government scholarship for students from SC/ST/OBC categories through respective departments.",
                  },
                  {
                    name: "Merit-cum-Means Scholarship",
                    link: "",
                    desc: "For minority students with financial need and academic merit through the Minority Affairs department.",
                  },
                ].map((sch) => (
                  <div
                    key={sch.name}
                    className="border border-border rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold text-sm text-foreground mb-1">
                          {sch.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {sch.desc}
                        </div>
                      </div>
                      {sch.link && (
                        <a
                          href={sch.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold text-white"
                          style={{ background: "#0f1e3d" }}
                        >
                          Visit ↗
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Hostel */}
          <TabsContent value="hostel">
            <div className="bg-white rounded-xl border border-border shadow-sm p-6">
              <h2 className="font-display font-bold text-xl text-foreground mb-4">
                Hostel Facilities
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                NTTC provides hostel accommodation for outstation students
                subject to availability. The hostel offers a safe and conducive
                environment for students coming from outside Dimapur.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Separate hostels for boys and girls",
                  "Furnished rooms with study area",
                  "Mess / Canteen facility",
                  "24-hour security",
                  "Reading room / Common room",
                  "Wi-Fi connectivity",
                ].map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground text-xs mt-4">
                For hostel availability and fees, contact the NTTC admission
                office directly.
              </p>
            </div>
          </TabsContent>

          {/* Students Affairs */}
          <TabsContent value="affairs">
            <div className="bg-white rounded-xl border border-border shadow-sm p-6">
              <h2 className="font-display font-bold text-xl text-foreground mb-4">
                Students Affairs &amp; Awards
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-sm text-foreground uppercase tracking-wide mb-3">
                    Student Activities
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Technical exhibitions and seminars",
                      "Industrial visits and field trips",
                      "Sports tournaments and cultural events",
                      "NSS / NCC activities",
                      "Yoga and physical fitness programmes",
                      "Annual techno-cultural fest",
                    ].map((a) => (
                      <li
                        key={a}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground uppercase tracking-wide mb-3">
                    Awards &amp; Recognition
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Best Student Award (Academic)",
                      "Best Student Award (Technical)",
                      "Sports Excellence Award",
                      "Cultural Achievement Award",
                      "Leadership Award",
                      "Placement Achievement Award",
                    ].map((a) => (
                      <li
                        key={a}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Map */}
          <TabsContent value="map">
            <div className="bg-white rounded-xl border border-border shadow-sm p-6">
              <h2 className="font-display font-bold text-xl text-foreground mb-2">
                Location Map
              </h2>
              <p className="text-muted-foreground text-sm mb-5">
                New Industrial Estate, Sub-Jail Junction (Tinali), Diphu
                Road-NH-36, Dimapur: Nagaland – 797112
              </p>
              <div className="rounded-xl overflow-hidden border border-border">
                <iframe
                  src="https://maps.google.com/maps?q=NTTC+Dimapur+Nagaland&output=embed"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="NTTC Location Map"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </PublicLayout>
  );
}
