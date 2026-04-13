// src/components/HeroSection.tsx
import { useEffect, useRef } from "react";
import { Link }              from "react-router-dom";

// ── Placeholder images — replace src with real photos ────────────────────────
export const HERO_IMAGES: Record<string, string> = {
  home:          "https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=85",
  weddings:      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1600&q=85",
  accommodation: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&q=85",
  meetings:      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=85",
  dining:        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85",
  packages:      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=85",
  gallery:       "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&q=85",
  contact:       "https://images.unsplash.com/photo-1439539698758-ba2680ecadb9?w=1600&q=85",
};

interface CtaItem {
  label: string;
  href:  string;
}

interface HeroSectionProps {
  image:           string;
  eyebrow?:        string;
  headline:        React.ReactNode;
  subheadline?:    string;
  ctaLabel?:       string;
  ctaHref?:        string;
  ctaSecondary?:   CtaItem | null;
  height?:         string;
  align?:          "center" | "left";
  overlay?:        string;
}

export default function HeroSection({
  image,
  eyebrow     = "Kasturi Bagh Estate",
  headline,
  subheadline = "",
  ctaLabel    = "Explore",
  ctaHref     = "/contact",
  ctaSecondary = null,
  height      = "100vh",
  align       = "center",
  overlay     = "bg-black/50",
}: HeroSectionProps) {
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    const onScroll = () => {
      const offset = window.scrollY * 0.3;
      el.style.transform = `translateY(${offset}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const textAlign = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <section className="relative overflow-hidden" style={{ height }}>

      <div ref={imgRef} className="absolute inset-0 scale-110">
        <img src={image}
          alt={typeof headline === "string" ? headline : "Royal Palms"}
          className="w-full h-full object-cover" loading="eager" />
      </div>

      <div className={`absolute inset-0 ${overlay}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      <div className={`relative z-10 h-full flex flex-col justify-end px-6 lg:px-20 pb-20
        max-w-7xl mx-auto w-full ${textAlign}`}>

        {align === "center" ? (
          <div className="gold-rule mb-5 max-w-xs mx-auto text-white/60">{eyebrow}</div>
        ) : (
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF68] font-medium mb-4">
            {eyebrow}
          </p>
        )}

        <h1 style={{ fontFamily: "var(--font-display)" }}
          className="text-5xl sm:text-6xl lg:text-8xl font-light text-white leading-[1.05]
            tracking-wide max-w-4xl page-enter">
          {headline}
        </h1>

        {subheadline && (
          <p className="mt-5 text-base sm:text-lg text-white/75 font-light max-w-xl
            leading-relaxed page-enter" style={{ animationDelay: "100ms" }}>
            {subheadline}
          </p>
        )}

        <div className="mt-8 flex flex-wrap gap-4 page-enter" style={{ animationDelay: "200ms" }}>
          <Link to={ctaHref}
            className="px-8 py-3.5 bg-[#B8963E] hover:bg-[#D4AF68] text-white text-xs
              tracking-[0.2em] uppercase font-medium transition-all duration-300
              hover:shadow-lg hover:shadow-[#B8963E]/30">
            {ctaLabel}
          </Link>
          {ctaSecondary && (
            <Link to={ctaSecondary.href}
              className="px-8 py-3.5 border border-white/60 hover:border-white text-white
                text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300
                backdrop-blur-sm hover:bg-white/10">
              {ctaSecondary.label}
            </Link>
          )}
        </div>

        {height === "100vh" && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="text-[9px] tracking-[0.3em] uppercase text-white/40">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-[#B8963E] to-transparent animate-pulse" />
          </div>
        )}
      </div>
    </section>
  );
}
