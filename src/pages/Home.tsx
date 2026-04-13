// ─────────────────────────────────────────────────────────────────────────────
// src/pages/Home.tsx
// ─────────────────────────────────────────────────────────────────────────────
import HeroSection, { HERO_IMAGES } from "../components/HeroSection";
import VenueCards                    from "../components/VenueCards";
import RoomCards                     from "../components/RoomCards";
import CTASection                    from "../components/CTASection";
import { Link }                      from "react-router-dom";

interface Pillar { num: string; label: string; sub: string; }
const PILLARS: Pillar[] = [
  { num:"6+",   label:"Distinct Venues",     sub:"From intimate poolside terraces to grand indoor halls" },
  { num:"50+",  label:"Rooms & Suites",      sub:"From heritage Jaipur rooms to family celebration suites"},
  { num:"200+", label:"Celebrations Hosted", sub:"Destination weddings celebrated across Jaipur"          },
];

interface Review { quote: string; name: string; event: string; }
// TODO: Replace with API call — GET /api/testimonials
const REVIEWS: Review[] = [
  { quote: "Kasturi Bagh made our daughter's wedding absolutely magical. The team managed every detail from the Mehendi to the reception — we just enjoyed every moment.", name: "Priya & Arjun Sharma", event: "Destination Wedding, December 2024" },
  { quote: "Being just 10 minutes from the airport made it so easy for our outstation guests. The grand hall and décor were beyond what we imagined.", name: "Meera Kapoor",        event: "Wedding Reception, November 2024" },
  { quote: "Hosted our annual company retreat at Kasturi Bagh — the AV setup, catering, and event coordination team were absolutely professional. 10/10.", name: "Rajiv Nair, CMO",      event: "Corporate Retreat, October 2024" },
];

function IntroSection() {
  return (
    <section className="py-24 px-6 lg:px-10 max-w-5xl mx-auto text-center">
      <div className="gold-rule mb-6 max-w-[200px] mx-auto" />
      <h2 style={{ fontFamily: "var(--font-display)" }}
        className="text-4xl lg:text-6xl font-light text-[#1A1714] leading-tight mb-6">
        Where Every Celebration<br />
        <em className="not-italic text-[#B8963E]">Becomes a Legacy</em>
      </h2>
      <p className="text-[#6B6560] font-light text-lg leading-relaxed max-w-2xl mx-auto mb-10">
        Minutes from Jaipur International Airport on Airport Road, Kasturi Bagh is Jaipur's
        most celebrated luxury wedding resort — where Rajasthan's timeless grandeur meets
        seamless modern hospitality.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {PILLARS.map(p => (
          <div key={p.label} className="text-center py-8 px-6 border border-[#EDE4D8] hover:border-[#B8963E] transition-colors group">
            <p style={{ fontFamily: "var(--font-display)" }}
              className="text-5xl font-light text-[#B8963E] mb-2 group-hover:scale-105 transition-transform">
              {p.num}
            </p>
            <p className="text-sm font-medium text-[#1A1714] uppercase tracking-[0.1em] mb-2">{p.label}</p>
            <p className="text-xs text-[#6B6560] font-light leading-relaxed">{p.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function EditorialSplit() {
  return (
    <section className="grid lg:grid-cols-2 min-h-[70vh]">
      <div className="img-zoom overflow-hidden">
        <img src="https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=900&q=80"
          alt="Sangeet celebration" className="w-full h-full object-cover min-h-[50vh] lg:min-h-0" />
      </div>
      <div className="bg-[#1A1714] flex items-center px-10 lg:px-16 py-16">
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#B8963E] mb-5 font-medium">Destination Weddings</p>
          <h2 style={{ fontFamily: "var(--font-display)" }}
            className="text-4xl lg:text-5xl font-light text-white leading-tight mb-6">
            Five days of celebration,<br />one lifetime of memories.
          </h2>
          <p className="text-white/55 font-light leading-relaxed mb-8 text-base">
            From the Mehndi lawn at sunrise to the grand reception under stars — our dedicated
            wedding team at Kasturi Bagh orchestrates every ritual, every detail, every moment.
          </p>
          <div className="w-10 h-px bg-[#B8963E] mb-8" />
          <ul className="space-y-3 mb-10">
            {["Dedicated wedding coordinator","Customised décor themes","Multi-cuisine catering team","5 minutes from Jaipur Airport"].map(i => (
              <li key={i} className="flex items-center gap-3 text-sm text-white/65 font-light">
                <span className="w-5 h-px bg-[#B8963E]" />{i}
              </li>
            ))}
          </ul>
          <Link to="/weddings"
            className="inline-block text-xs tracking-[0.2em] uppercase font-medium
              px-8 py-3.5 border border-[#B8963E] text-[#D4AF68] hover:bg-[#B8963E]
              hover:text-white transition-all duration-300">
            Explore Wedding Venues
          </Link>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 bg-[#FAF7F2] px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="gold-rule mb-5 max-w-[180px] mx-auto" />
          <h2 style={{ fontFamily: "var(--font-display)" }} className="text-4xl font-light text-[#1A1714]">
            Voices of Our Guests
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map(r => (
            <div key={r.name} className="bg-white p-8 border border-[#EDE4D8] hover:border-[#B8963E] transition-colors">
              <p className="text-3xl text-[#B8963E] mb-4 font-light leading-none">"</p>
              <p style={{ fontFamily: "var(--font-display)" }}
                className="text-lg font-light text-[#1A1714] leading-relaxed mb-6 italic">
                {r.quote}
              </p>
              <div className="w-8 h-px bg-[#B8963E] mb-4" />
              <p className="text-sm font-medium text-[#1A1714]">{r.name}</p>
              <p className="text-xs text-[#B8963E] mt-1">{r.event}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="page-enter">
      <HeroSection image={HERO_IMAGES.home} eyebrow="Welcome to Kasturi Bagh"
        headline={<>Destination<br/>Weddings &<br/>Beyond</>}
        subheadline="Luxury Wedding Resort on Airport Road, Jagatpura — Jaipur's finest event destination."
        ctaLabel="Plan Your Celebration" ctaHref="/contact"
        ctaSecondary={{ label: "View Venues", href: "/weddings" }} />
      <IntroSection />
      <EditorialSplit />
      <VenueCards title="Our Venues" subtitle="From intimate terrace evenings to grand ballroom galas." maxShow={3} />
      <RoomCards  title="Stay With Us" subtitle="80 rooms and suites, each with its own story." maxShow={3} />
      <Testimonials />
      <CTASection variant="image"
        image="https://images.unsplash.com/photo-1519741497674-611481863552?w=1400&q=80"
        headline={"Your Story Begins\nHere"}
        stats={[
          { value:"6+",   label:"Venues"            },
          { value:"50+",  label:"Rooms"              },
          { value:"200+", label:"Weddings Celebrated"},
          { value:"5 min",label:"From Airport"       },
        ]}
      />
    </div>
  );
}
