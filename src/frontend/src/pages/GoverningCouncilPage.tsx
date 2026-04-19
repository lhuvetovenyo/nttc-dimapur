import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const members = [
  {
    role: "President",
    name: "Commissioner & Secretary, Industry & Commerce, Govt. of Nagaland",
  },
  {
    role: "Vice President",
    name: "Director, Industry & Commerce, Govt. of Nagaland",
  },
  { role: "Secretary", name: "Principal, NTTC Dimapur" },
  { role: "Treasurer", name: "Finance Officer, NTTC Dimapur" },
  { role: "Member – MSME-DI", name: "Representative, MSME-DI, Dimapur" },
  { role: "Member – NSIC", name: "Representative, NSIC, Dimapur" },
  {
    role: "Member – SBI",
    name: "Representative, State Bank of India, Dimapur",
  },
  {
    role: "Member – NIA",
    name: "Representative, Nagaland Industries Association",
  },
  {
    role: "Member – Educationist",
    name: "Educationist / Expert (Nominated by State Govt.)",
  },
  {
    role: "Member – NSTC",
    name: "Representative, Nagaland Science & Technology Council",
  },
];

export function GoverningCouncilPage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Governing Council"
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Governing Council" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6 mb-8">
          <h2 className="font-display font-bold text-xl text-foreground mb-3">
            GOVERNING BODY / ADMINISTRATIVE BODY
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            NTTC has been registered with the Govt. of Nagaland vide No.
            H/RS-3873 dt. 01/11/04 under Registration of Societies Act 1860. The
            governing body oversees the administration, policy formulation, and
            strategic direction of the institution ensuring excellence in
            technical training and tool room services.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The Society is managed by a Governing Body comprising
            representatives from the State Government departments, industry
            associations, financial institutions, and academic experts, ensuring
            a balanced and effective governance structure.
          </p>
        </div>
        <h3 className="font-display font-bold text-lg text-foreground mb-4">
          Governing Body Members
        </h3>
        <div className="rounded-xl overflow-hidden border border-border shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr
                style={{
                  background: "linear-gradient(135deg, #0f1e3d, #162d55)",
                }}
              >
                <th className="text-left px-5 py-3 text-white font-semibold text-xs uppercase tracking-wide w-8">
                  S/N
                </th>
                <th className="text-left px-5 py-3 text-white font-semibold text-xs uppercase tracking-wide">
                  Designation / Role
                </th>
                <th className="text-left px-5 py-3 text-white font-semibold text-xs uppercase tracking-wide">
                  Member Details
                </th>
              </tr>
            </thead>
            <tbody>
              {members.map((m, i) => (
                <tr
                  key={m.role}
                  className={i % 2 === 0 ? "bg-white" : "bg-secondary/30"}
                >
                  <td className="px-5 py-3 text-muted-foreground font-medium">
                    {i + 1}
                  </td>
                  <td className="px-5 py-3 font-semibold text-foreground">
                    {m.role}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{m.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PublicLayout>
  );
}
