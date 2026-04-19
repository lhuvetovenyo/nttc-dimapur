import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const slides = [
  {
    image:
      "https://nttcdimapur.org.in/wp-content/uploads/2025/04/edited1-1200x400.jpg",
    headline: "Technology – Innovation – Development",
    subline: "Nagaland Tool Room & Training Centre, Dimapur",
  },
  {
    image:
      "https://nttcdimapur.org.in/wp-content/uploads/2025/11/nttc_ai-01-1200x400.jpg",
    headline: "AI Future Skills Centre of Excellence",
    subline:
      "Building tomorrow's workforce with cutting-edge technology training",
  },
  {
    image:
      "https://nttcdimapur.org.in/wp-content/uploads/2025/11/nttc_ai-03-1200x400.jpg",
    headline: "Shaping Skilled Professionals",
    subline: "ISO 9001:2015 Certified · AICTE Approved · Govt. of Nagaland",
  },
  {
    image:
      "https://nttcdimapur.org.in/wp-content/uploads/2025/11/nttc_ai-01a-1200x400.jpg",
    headline: "Industry-Ready Graduates",
    subline: "Hands-on training with real-world industry exposure",
  },
  {
    image:
      "https://nttcdimapur.org.in/wp-content/uploads/2025/04/nttc_02-1200x400.jpg",
    headline: "Empowering Youth, Building Nation",
    subline: "Diploma Programs · Short-Term Courses · PMKVY · DDU-GKY",
  },
  {
    image:
      "https://nttcdimapur.org.in/wp-content/uploads/2025/04/nttc_01-1200x400.jpg",
    headline: "World-Class Training Facilities",
    subline: "Modern machine shops, labs and advanced manufacturing equipment",
  },
  {
    image:
      "https://nttcdimapur.org.in/wp-content/uploads/2025/04/nttc_03-1200x400.jpg",
    headline: "NTTC Campus, Dimapur",
    subline:
      "New Industrial Estate, Sub-Jail Junction (Tinali), Diphu Road-NH-36",
  },
  {
    image:
      "https://nttcdimapur.org.in/wp-content/uploads/2025/04/nttc_04-1200x400.jpg",
    headline: "Skill Development for Nagaland",
    subline: "Registered with Govt. of Nagaland · Est. 2006",
  },
  {
    image:
      "https://nttcdimapur.org.in/wp-content/uploads/2025/04/nttc_05-1200x400.jpg",
    headline: "10,000+ Alumni Placed",
    subline: "Strong industry partnerships and placement support",
  },
  {
    image:
      "https://nttcdimapur.org.in/wp-content/uploads/2025/04/nttc_06-1200x400.jpg",
    headline: "26+ Training Programmes",
    subline: "Short-term and long-term courses across multiple disciplines",
  },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (idx: number) => {
      if (animating) return;
      setAnimating(true);
      setTimeout(() => {
        setCurrent((idx + slides.length) % slides.length);
        setAnimating(false);
      }, 300);
    },
    [animating],
  );

  useEffect(() => {
    const t = setInterval(() => goTo(current + 1), 5000);
    return () => clearInterval(t);
  }, [current, goTo]);

  const slide = slides[current];

  return (
    <section
      id="home"
      className="relative h-[520px] md:h-[600px] overflow-hidden"
    >
      {/* Slides */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          animating ? "opacity-0" : "opacity-100"
        }`}
      >
        <img
          src={slide.image}
          alt={slide.headline}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15,30,61,0.55) 0%, rgba(15,30,61,0.75) 60%, rgba(15,30,61,0.9) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <div className="mb-4">
          <span className="inline-block px-4 py-1 rounded-full border border-gold/50 text-gold text-xs font-semibold tracking-widest uppercase">
            Govt. of Nagaland Society
          </span>
        </div>
        <h1
          className="font-display font-bold text-white text-3xl md:text-5xl lg:text-6xl leading-tight mb-4 max-w-4xl"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
        >
          {slide.headline}
        </h1>
        <p className="text-white/80 text-base md:text-lg max-w-2xl mb-8">
          {slide.subline}
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          <Link
            to="/programs"
            data-ocid="hero.primary_button"
            className="px-7 py-3 rounded-full bg-gold text-navy font-bold text-sm hover:bg-gold-light transition-all shadow-lg hover:shadow-gold/30"
          >
            Explore Programs
          </Link>
          <Link
            to="/contact"
            data-ocid="hero.enquire_button"
            className="px-7 py-3 rounded-full border-2 border-amber-400/70 text-amber-400 font-semibold text-sm hover:bg-amber-400/10 hover:border-amber-400 transition-all"
          >
            Enquire
          </Link>
          <Link
            to="/admission"
            data-ocid="hero.secondary_button"
            className="px-7 py-3 rounded-full border-2 border-white/50 text-white font-semibold text-sm hover:bg-white/10 transition-all"
          >
            Apply Now
          </Link>
        </div>
      </div>

      {/* Arrows */}
      <button
        type="button"
        onClick={() => goTo(current - 1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
        aria-label="Previous"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => goTo(current + 1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
        aria-label="Next"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((s, i) => (
          <button
            key={s.image}
            type="button"
            onClick={() => goTo(i)}
            className={`rounded-full transition-all ${
              i === current
                ? "w-6 h-2 bg-gold"
                : "w-2 h-2 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
