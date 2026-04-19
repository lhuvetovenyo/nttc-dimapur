import {
  BookOpen,
  Calendar,
  GalleryHorizontal,
  Inbox,
  Newspaper,
  Users,
} from "lucide-react";
import {
  useAllContactSubmissions,
  useAllEvents,
  useAllGalleryImages,
  useAllNews,
  useAllPrograms,
  useAllStaff,
} from "../../hooks/useQueries";

const stats = [
  { label: "Programs", icon: BookOpen, key: "programs" },
  { label: "News Articles", icon: Newspaper, key: "news" },
  { label: "Events", icon: Calendar, key: "events" },
  { label: "Staff Members", icon: Users, key: "staff" },
  { label: "Gallery Images", icon: GalleryHorizontal, key: "gallery" },
  { label: "Submissions", icon: Inbox, key: "submissions" },
];

export function DashboardTab() {
  const { data: programs } = useAllPrograms();
  const { data: news } = useAllNews();
  const { data: events } = useAllEvents();
  const { data: staff } = useAllStaff();
  const { data: gallery } = useAllGalleryImages();
  const { data: submissions } = useAllContactSubmissions();

  const counts: Record<string, number> = {
    programs: programs?.length ?? 0,
    news: news?.length ?? 0,
    events: events?.length ?? 0,
    staff: staff?.length ?? 0,
    gallery: gallery?.length ?? 0,
    submissions: submissions?.length ?? 0,
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-navy">Welcome back!</h2>
        <p className="text-muted-foreground mt-1">
          Here's an overview of your content.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map(({ label, icon: Icon, key }) => (
          <div
            key={key}
            className="bg-white rounded-xl border border-border p-6 flex items-center gap-4"
            data-ocid={`dashboard.${key}.card`}
          >
            <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center flex-shrink-0">
              <Icon className="w-6 h-6 text-gold" />
            </div>
            <div>
              <p className="text-3xl font-bold text-navy">{counts[key]}</p>
              <p className="text-muted-foreground text-sm">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-xl border border-border p-6">
        <h3 className="font-bold text-navy mb-2">Getting Started</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Use the sidebar navigation to manage all sections of the CityBridge
          Institute website. You can edit the Hero section, update About
          content, manage Programs, publish News & Events, update Staff
          profiles, add Gallery images, and view Contact submissions.
        </p>
      </div>
    </div>
  );
}
