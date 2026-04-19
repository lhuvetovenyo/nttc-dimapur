import type { GalleryImage } from "../backend.d";

const PLACEHOLDERS = [
  {
    key: "lab",
    imageUrl: "/assets/generated/gallery-lab.dim_600x400.jpg",
    caption: "CNC Workshop",
  },
  {
    key: "campus1",
    imageUrl: "/assets/generated/gallery-campus1.dim_600x400.jpg",
    caption: "Campus Grounds",
  },
  {
    key: "auditorium",
    imageUrl: "/assets/generated/gallery-auditorium.dim_600x400.jpg",
    caption: "Auditorium",
  },
  {
    key: "sports",
    imageUrl: "/assets/generated/gallery-sports.dim_600x400.jpg",
    caption: "Sports Facilities",
  },
  {
    key: "hero1",
    imageUrl: "/assets/generated/nttc-hero-1.dim_1200x400.jpg",
    caption: "Training Hall",
  },
  {
    key: "hero3",
    imageUrl: "/assets/generated/nttc-hero-3.dim_1200x400.jpg",
    caption: "Practical Labs",
  },
];

interface Props {
  images?: GalleryImage[];
}

export function GallerySection({ images }: Props) {
  const items =
    images && images.length > 0
      ? images.map((img) => ({
          key: img.imageUrl,
          imageUrl: img.imageUrl,
          caption: img.caption,
        }))
      : PLACEHOLDERS;

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-bold uppercase tracking-widest mb-4">
            Campus Life
          </span>
          <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mb-3">
            Photo Gallery
          </h2>
          <p className="text-muted-foreground text-sm">
            A glimpse into the NTTC campus, workshops, and student life.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((img, i) => (
            <div
              key={img.key}
              data-ocid={`gallery.item.${i + 1}`}
              className={`group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={img.imageUrl}
                alt={img.caption}
                className="w-full h-full object-cover aspect-video group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/40 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-semibold text-sm">
                  {img.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
