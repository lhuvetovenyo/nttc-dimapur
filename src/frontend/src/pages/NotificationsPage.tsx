import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";
import { usePublishedNews } from "../hooks/useQueries";

const hashToTab: Record<string, string> = {
  "#advertisements": "advertisements",
  "#tenders": "tenders",
};

function getTabFromHash() {
  return hashToTab[window.location.hash] ?? "notifications";
}

export function NotificationsPage() {
  const { data: news, isLoading } = usePublishedNews();
  const [activeTab, setActiveTab] = useState(getTabFromHash);

  useEffect(() => {
    setActiveTab(getTabFromHash());
  }, []);

  useEffect(() => {
    const handler = () => setActiveTab(getTabFromHash());
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  return (
    <PublicLayout>
      <PageBanner
        title="Press Release & Notifications"
        breadcrumbs={[{ label: "Press Release" }]}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Important Notice */}
        <div className="bg-secondary/50 rounded-xl border border-border p-5 mb-8">
          <div className="flex items-start gap-3">
            <Bell className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                Government of Nagaland – Directorate of Technical Education
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                All notifications, tender documents, and official announcements
                are published here. For AICTE Scholarship and Fellowship
                Schemes, click the link below.
              </p>
              <a
                href="https://www.aicte-india.org/schemes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-2 text-primary text-sm font-semibold hover:underline"
              >
                Click here for AICTE Scholarship/Fellowship Schemes{" "}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="advertisements">Advertisements</TabsTrigger>
            <TabsTrigger value="tenders">Tenders</TabsTrigger>
          </TabsList>

          <TabsContent value="notifications">
            {isLoading ? (
              <div
                data-ocid="notifications.loading_state"
                className="space-y-3"
              >
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-20 rounded-xl" />
                ))}
              </div>
            ) : news && news.length > 0 ? (
              <div className="space-y-3">
                {news.map((item, i) => (
                  <div
                    key={item.id}
                    data-ocid={`notifications.item.${i + 1}`}
                    className="bg-white rounded-xl border border-border shadow-sm p-5 hover:border-primary/30 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-sm text-foreground">
                          {item.title}
                        </div>
                        {item.content && (
                          <div className="text-muted-foreground text-sm mt-1">
                            {item.content}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                data-ocid="notifications.empty_state"
                className="text-center py-16 text-muted-foreground"
              >
                <Bell className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p>No notifications at this time. Please check back later.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="advertisements">
            <div className="space-y-3">
              {[
                {
                  title: "Admission Notice 2024-25",
                  date: "March 2024",
                  desc: "Applications invited for Diploma in Mechanical Engineering, Diploma in CS&E, and D.Voc programmes for the academic year 2024-25.",
                },
                {
                  title: "Recruitment Notice – Faculty Positions",
                  date: "January 2024",
                  desc: "NTTC invites applications from eligible candidates for faculty positions in Mechanical and Computer Science departments.",
                },
                {
                  title: "Short Term Course Batch – Registration Open",
                  date: "Ongoing",
                  desc: "Registration for CNC Programming, AutoCAD, Web Designing, and other short-term courses is now open.",
                },
              ].map((ad, i) => (
                <div
                  key={ad.title}
                  data-ocid={`notifications.item.${i + 1}`}
                  className="bg-white rounded-xl border border-border shadow-sm p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold text-sm text-foreground">
                        {ad.title}
                      </div>
                      <div className="text-muted-foreground text-xs mt-1">
                        {ad.date}
                      </div>
                      <div className="text-muted-foreground text-sm mt-2">
                        {ad.desc}
                      </div>
                    </div>
                    <span className="flex-shrink-0 text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-semibold">
                      New
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tenders">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5 text-sm text-amber-800">
              <strong>Note:</strong> For the latest tender documents, visit the{" "}
              <a
                href="https://nttcdimapur.org.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline hover:text-amber-900"
              >
                official NTTC website
              </a>
              .
            </div>
            <div className="space-y-3">
              {[
                {
                  title: "Tender for Supply of CNC Consumables",
                  date: "February 2024",
                  ref: "NTTC/TND/2024/01",
                  status: "Open",
                },
                {
                  title: "Tender for Annual Maintenance Contract – Computers",
                  date: "January 2024",
                  ref: "NTTC/TND/2024/02",
                  status: "Open",
                },
                {
                  title: "Tender for Canteen/Mess Facility",
                  date: "December 2023",
                  ref: "NTTC/TND/2023/05",
                  status: "Closed",
                },
              ].map((t, i) => (
                <div
                  key={t.ref}
                  data-ocid={`notifications.item.${i + 1}`}
                  className="bg-white rounded-xl border border-border shadow-sm p-5"
                >
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-foreground">
                        {t.title}
                      </div>
                      <div className="text-muted-foreground text-xs mt-1">
                        {t.ref} • {t.date}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex-shrink-0 text-xs px-2 py-1 rounded-full font-semibold ${
                          t.status === "Open"
                            ? "bg-green-100 text-green-700"
                            : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        {t.status}
                      </span>
                      <a
                        href="https://nttcdimapur.org.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline border border-primary/30 rounded-lg px-3 py-1.5 hover:bg-primary/5 transition-colors"
                      >
                        View on NTTC Site <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </PublicLayout>
  );
}
