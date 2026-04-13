// src/components/CTASection.tsx
import { Link } from "react-router-dom";

interface CtaItem {
  label: string;
  href:  string;
}

interface StatItem {
  value: string;
  label: string;
}

interface CTASectionProps {
  variant?:      "dark" | "image";
  image?:        string;
  eyebrow?:      string;
  headline?:     string;
  body?:         string;
  primaryCta?:   CtaItem | null;
  secondaryCta?: CtaItem | null;
  stats?:        StatItem[];
}

export default function CTASection({
  variant      = "dark",
  image        = "https://images.unsplash.com/photo-1519741497674-611481863552?w=1400&q=80",
  eyebrow      = "Begin Your Journey",
  headline     = "Let Us Create Something\nUnforgettable Together",
  body         = "Our dedicated wedding and events team is available to guide you through every detail — from the first inquiry to the final toast.",
  primaryCta   = { label: "Request a Proposal", href: "/contact" },
  secondaryCta = { label: "Download Brochure",  href: "/brochure.pdf" },
  stats        = [
    { value: "500+",  label: "Weddings Celebrated" },
    { value: "80",    label: "Rooms & Suites"       },
    { value: "7",     label: "Event Venues"          },
    { value: "25 Ac", label: "Estate Grounds"        },
  ],
}: CTASectionProps) {
  const bg = variant === "image"
    ? { backgroundImage: `url(${image})`, backgroundSize: "cover" as const, backgroundPosition: "center" }
    : {};

  return (
    <section className="relative" style={bg}>
      <div className={`absolute inset-0 ${variant === "image" ? "bg-[#1A1714]/85" : "bg-[#1A1714]"}`} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B8963E] to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10 py-24 text-center">
        <div className="gold-rule mb-6 max-w-[180px] mx-auto text-white/50">{eyebrow}</div>

        <h2 style={{ fontFamily: "var(--font-display)" }}
          className="text-4xl sm:text-5xl lg:text-6xl font-light text-white mb-6 leading-tight whitespace-pre-line">
          {headline}
        </h2>

        <p className="text-white/65 font-light text-base leading-relaxed max-w-xl mx-auto mb-10">{body}</p>

        <div className="flex flex-wrap justify-center gap-4">
          {primaryCta && (
            <Link to={primaryCta.href}
              className="px-10 py-4 bg-[#B8963E] hover:bg-[#D4AF68] text-white text-xs
                tracking-[0.2em] uppercase font-medium transition-all duration-300 hover:shadow-xl">
              {primaryCta.label}
            </Link>
          )}
          {secondaryCta && (
            <a href={secondaryCta.href} target="_blank" rel="noopener noreferrer"
              className="px-10 py-4 border border-white/40 hover:border-white text-white/80
                hover:text-white text-xs tracking-[0.2em] uppercase font-medium
                transition-all duration-300 hover:bg-white/10">
              {secondaryCta.label}
            </a>
          )}
        </div>

        {stats.length > 0 && (
          <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(s => (
              <div key={s.label} className="text-center">
                <p style={{ fontFamily: "var(--font-display)" }}
                  className="text-4xl font-light text-[#D4AF68] mb-1">{s.value}</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B8963E] to-transparent" />
    </section>
  );
}
