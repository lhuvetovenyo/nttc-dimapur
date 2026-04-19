import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";

const rooms = [
  {
    programme: "ENGINEERING & TECHNOLOGY",
    level: "DIPLOMA",
    type: "Other",
    name: "DRAWING HALL",
    area: "112.2",
    building: "TRAINING BLOCK",
  },
  {
    programme: "ENGINEERING & TECHNOLOGY",
    level: "DIPLOMA",
    type: "Laboratory",
    name: "LAB",
    area: "350",
    building: "LAB",
  },
  {
    programme: "ENGINEERING & TECHNOLOGY",
    level: "DIPLOMA",
    type: "Seminar Hall",
    name: "SMH",
    area: "200",
    building: "TRAINING BLOCK",
  },
  {
    programme: "ENGINEERING & TECHNOLOGY",
    level: "DIPLOMA",
    type: "Classroom",
    name: "TRG",
    area: "140",
    building: "TRAINING BLOCK",
  },
  {
    programme: "ENGINEERING & TECHNOLOGY",
    level: "DIPLOMA",
    type: "Tutorial Room",
    name: "TUTOR",
    area: "35",
    building: "TRAINING BLOCK",
  },
  {
    programme: "ENGINEERING & TECHNOLOGY",
    level: "DIPLOMA",
    type: "Additional Workshop",
    name: "WELD",
    area: "400",
    building: "WELDING SECTION",
  },
  {
    programme: "ENGINEERING & TECHNOLOGY",
    level: "DIPLOMA",
    type: "Workshop",
    name: "WRKSHP",
    area: "700",
    building: "WORKSHOP",
  },
];

export function InfrastructurePage() {
  return (
    <PublicLayout>
      <PageBanner
        title="Infrastructure & Resources"
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Infrastructure" },
        ]}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Rooms Table */}
        <section>
          <h2 className="font-display font-bold text-xl text-foreground mb-5">
            Rooms &amp; Facilities
          </h2>
          <div className="rounded-xl overflow-hidden border border-border shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr
                    style={{
                      background: "linear-gradient(135deg, #0f1e3d, #162d55)",
                    }}
                  >
                    {[
                      "Programme",
                      "Level",
                      "Room Type",
                      "Room ID/Name",
                      "Area (Sqm)",
                      "Building",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-white font-semibold text-xs uppercase tracking-wide"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((r, i) => (
                    <tr
                      key={r.name}
                      className={i % 2 === 0 ? "bg-white" : "bg-secondary/30"}
                    >
                      <td className="px-4 py-3 text-xs text-foreground">
                        {r.programme}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">
                        {r.level}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">
                        {r.type}
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold text-foreground">
                        {r.name}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground text-right">
                        {r.area}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">
                        {r.building}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Library */}
        <section className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h2 className="font-display font-bold text-xl text-foreground mb-4">
            Library
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "Library Books & Titles", value: "2,000+" },
              { label: "Online Journals", value: "Available" },
              { label: "E-Library Access", value: "Available" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-secondary/30 rounded-lg p-4 text-center"
              >
                <div className="font-bold text-lg text-primary">
                  {item.value}
                </div>
                <div className="text-muted-foreground text-xs mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Computing & Internet */}
        <section className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h2 className="font-display font-bold text-xl text-foreground mb-4">
            Computing &amp; Internet Infrastructure
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-sm text-foreground mb-3">
                Computing Facilities
              </h4>
              <ul className="space-y-2">
                {[
                  "High-end Servers",
                  "CAD/CAM Workstations",
                  "Desktop PCs (50+ nodes)",
                  "Network Laser Printers",
                  "A1 Plotter for engineering drawings",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm text-foreground mb-3">
                Software Available
              </h4>
              <ul className="space-y-2">
                {[
                  "AutoCAD (2D/3D)",
                  "Pro-E / Creo 1.0",
                  "CATIA V5 R20",
                  "CAM Software",
                  "MS Office Suite",
                  "Programming IDEs (Python, C, Java)",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-4 p-3 bg-secondary/30 rounded-lg text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Internet:</span>{" "}
            High-speed broadband connectivity with LAN/WAN infrastructure across
            all labs and classrooms.
          </div>
        </section>

        {/* Sports */}
        <section className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h2 className="font-display font-bold text-xl text-foreground mb-4">
            Games, Sports &amp; Activities
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-sm text-foreground mb-3">
                Games &amp; Sports Facilities
              </h4>
              <ul className="space-y-2">
                {[
                  "Outdoor sports ground",
                  "Indoor games room",
                  "Volleyball court",
                  "Badminton court",
                  "Table tennis",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm text-foreground mb-3">
                Extra-Curricular &amp; Soft Skills
              </h4>
              <ul className="space-y-2">
                {[
                  "Soft skill development workshops",
                  "NCC / NSS / Sports & Yoga",
                  "Annual technical exhibitions",
                  "Industrial visits & tours",
                  "Cultural events & seminars",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
