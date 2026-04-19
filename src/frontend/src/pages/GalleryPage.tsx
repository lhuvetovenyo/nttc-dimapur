import { Skeleton } from "@/components/ui/skeleton";
import { Images } from "lucide-react";
import { useEffect } from "react";
import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";
import { useAllGalleryImages } from "../hooks/useQueries";

const defaultImages = [
  {
    id: "d1",
    url: "https://nttcdimapur.org.in/wp-content/uploads/2025/11/Nirmala-Sitharaman-1.jpg",
    caption:
      "AI Future Skills Centre of Excellence — Inauguration by Finance Minister Smt. Nirmala Sitharaman",
    category: "Events",
  },
  {
    id: "d2",
    url: "https://nttcdimapur.org.in/wp-content/uploads/2025/08/WhatsApp-Image-2025-08-25-at-13.15.35.jpg",
    caption: "Official Visit to Bharat Forge Ltd., Pune",
    category: "Industrial Visit",
  },
  {
    id: "d3",
    url: "https://nttcdimapur.org.in/wp-content/uploads/2025/08/Rangapahar-army-01-1.jpg",
    caption: "Vocational Training at Rangapahar Military Station",
    category: "Training",
  },
  {
    id: "d4",
    url: "https://nttcdimapur.org.in/wp-content/uploads/2025/07/SteelFab-Nagaland_01.jpg",
    caption: "SteelFab Nagaland 2025 Event",
    category: "Events",
  },
  {
    id: "d5",
    url: "https://nttcdimapur.org.in/wp-content/uploads/2025/09/NTTC-in-collaboration-with-Start-up-Nagaland-3.jpg",
    caption: "NTTC in Collaboration with Start-up Nagaland",
    category: "Collaboration",
  },
  {
    id: "d6",
    url: "https://nttcdimapur.org.in/wp-content/uploads/2025/08/RCHobby-Tech-visited-NTTC-1.jpg",
    caption: "RCHobby Tech Industry Visit to NTTC",
    category: "Visit",
  },
  {
    id: "d7",
    url: "https://nttcdimapur.org.in/wp-content/uploads/2025/06/The-Department-of-Technical-Education-visited.jpg",
    caption: "Department of Technical Education Official Visit",
    category: "Visit",
  },
  {
    id: "d8",
    url: "https://nttcdimapur.org.in/wp-content/uploads/2025/05/IMG_5151.jpg",
    caption: "Centre of Excellence — Industry 4.0",
    category: "Campus",
  },
  {
    id: "d9",
    url: "https://nttcdimapur.org.in/wp-content/uploads/2025/05/02-20220923121458__MG_6150.jpg",
    caption: "NTTC Students & Faculty Group Photo",
    category: "Campus",
  },
];

export function GalleryPage() {
  const { data: images, isLoading } = useAllGalleryImages();

  const displayImages = images && images.length > 0 ? images : defaultImages;

  // Scroll to #activities section if hash is present
  useEffect(() => {
    if (window.location.hash === "#activities") {
      setTimeout(() => {
        const el = document.getElementById("activities");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }

    const handler = () => {
      if (window.location.hash === "#activities") {
        const el = document.getElementById("activities");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  return (
    <PublicLayout>
      <PageBanner title="Photo Gallery" breadcrumbs={[{ label: "Photos" }]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-bold text-xl text-foreground">
            Campus &amp; Training Facilities
          </h2>
          <span className="text-muted-foreground text-sm">
            {displayImages.length} photos
          </span>
        </div>

        {isLoading ? (
          <div
            data-ocid="gallery.loading_state"
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Skeleton key={i} className="h-48 rounded-xl" />
            ))}
          </div>
        ) : displayImages.length > 0 ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {displayImages.map((img, i) => (
              <div
                key={img.id}
                data-ocid={`gallery.item.${i + 1}`}
                className="group relative overflow-hidden rounded-xl border border-border shadow-sm hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="aspect-square overflow-hidden bg-secondary">
                  <img
                    src={img.url}
                    alt={
                      (img as any).caption ||
                      (img as any).alt ||
                      "Gallery image"
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                {((img as any).caption || (img as any).category) && (
                  <div className="p-3">
                    <div className="text-xs font-medium text-foreground leading-snug">
                      {(img as any).caption}
                    </div>
                    {(img as any).category && (
                      <div className="text-xs text-muted-foreground mt-1">
                        {(img as any).category}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div
            data-ocid="gallery.empty_state"
            className="text-center py-20 text-muted-foreground"
          >
            <Images className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No gallery images available. Check back soon.</p>
          </div>
        )}

        {/* Students' Activities section */}
        <section id="activities" className="mt-16 pt-10 border-t border-border">
          <h2 className="font-display font-bold text-2xl text-foreground mb-2">
            Students' Activities
          </h2>
          <p className="text-muted-foreground text-sm mb-8">
            Highlights from student events, cultural programs, sports, technical
            exhibitions, and campus life at NTTC Dimapur.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                title: "Annual Techno-Cultural Fest",
                desc: "Students showcase technical projects and cultural performances at the annual fest.",
                icon: "🎭",
              },
              {
                title: "Industrial Visits",
                desc: "Students visit leading industries and manufacturing plants for hands-on exposure.",
                icon: "🏭",
              },
              {
                title: "Sports Tournaments",
                desc: "Inter-departmental sports competitions promoting teamwork and physical fitness.",
                icon: "⚽",
              },
              {
                title: "Technical Exhibitions",
                desc: "Students display innovative projects and models to faculty and industry guests.",
                icon: "🔧",
              },
              {
                title: "NSS / NCC Activities",
                desc: "Community service, camps, and disciplinary training through NSS and NCC units.",
                icon: "🎖️",
              },
              {
                title: "Placement Drives",
                desc: "Campus recruitment events connecting students with top employers and industries.",
                icon: "💼",
              },
            ].map((act) => (
              <div
                key={act.title}
                className="bg-white rounded-xl border border-border shadow-sm p-5 hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-3">{act.icon}</div>
                <h3 className="font-semibold text-sm text-foreground mb-1">
                  {act.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {act.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
