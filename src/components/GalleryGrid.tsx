// src/components/GalleryGrid.tsx
import { useState } from "react";

type SpanType = "normal" | "tall" | "wide";

interface GalleryItem {
  id:       number;
  src:      string;
  thumb:    string;
  alt:      string;
  category: string;
  span:     SpanType;
}

// TODO: Replace with API call — GET /api/gallery?category=
const GALLERY_ITEMS: GalleryItem[] = [
  { id:1,  src:"https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=85", thumb:"https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80", alt:"Grand wedding ceremony",     category:"Weddings",      span:"tall"   },
  { id:2,  src:"https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=85", thumb:"https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80", alt:"Garden wedding mandap",      category:"Weddings",      span:"normal" },
  { id:3,  src:"https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=85", thumb:"https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80", alt:"Floral wedding arch",         category:"Weddings",      span:"wide"   },
  { id:4,  src:"https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200&q=85",    thumb:"https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=600&q=80",    alt:"Wedding reception evening",  category:"Weddings",      span:"normal" },
  { id:5,  src:"https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=1200&q=85", thumb:"https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=600&q=80", alt:"Sangeet celebration",         category:"Weddings",      span:"tall"   },
  { id:6,  src:"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=85", thumb:"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80", alt:"Grand Pavilion interior",    category:"Venues",        span:"wide"   },
  { id:7,  src:"https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=1200&q=85", thumb:"https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=600&q=80", alt:"Royal Durbar Hall",           category:"Venues",        span:"normal" },
  { id:8,  src:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=85", thumb:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80", alt:"Lakeside Terrace sunset",    category:"Venues",        span:"tall"   },
  { id:9,  src:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=85", thumb:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80", alt:"Maharaja Suite bedroom",     category:"Accommodation", span:"normal" },
  { id:10, src:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=85", thumb:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80", alt:"Garden Villa plunge pool",   category:"Accommodation", span:"wide"   },
  { id:11, src:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85", thumb:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", alt:"Fine dining table setup",   category:"Dining",        span:"normal" },
  { id:12, src:"https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1200&q=85", thumb:"https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&q=80", alt:"Wedding cake cutting",       category:"Dining",        span:"tall"   },
];

const CATEGORIES: string[] = ["All","Weddings","Venues","Accommodation","Dining"];

const ASPECT: Record<SpanType, string> = {
  tall:   "3/4",
  wide:   "4/3",
  normal: "1/1",
};

// ── Lightbox ──────────────────────────────────────────────────────────────────
interface LightboxProps {
  items:  GalleryItem[];
  index:  number;
  onClose: () => void;
  onNav:  (dir: number) => void;
}
function Lightbox({ items, index, onClose, onNav }: LightboxProps) {
  const item = items[index];
  if (!item) return null;
  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center" onClick={onClose}>
      <button onClick={onClose}
        className="absolute top-6 right-6 text-white/60 hover:text-white text-xs
          tracking-[0.2em] uppercase flex items-center gap-2 transition-colors">
        Close
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
      <div className="absolute top-6 left-6 text-white/40 text-xs tracking-[0.2em]">
        {index + 1} / {items.length}
      </div>
      {index > 0 && (
        <button onClick={e => { e.stopPropagation(); onNav(-1); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 border border-white/20
            flex items-center justify-center text-white hover:bg-white/10 transition-colors">
          ←
        </button>
      )}
      <img src={item.src} alt={item.alt}
        className="max-w-[85vw] max-h-[85vh] object-contain"
        onClick={e => e.stopPropagation()} />
      {index < items.length - 1 && (
        <button onClick={e => { e.stopPropagation(); onNav(1); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 border border-white/20
            flex items-center justify-center text-white hover:bg-white/10 transition-colors">
          →
        </button>
      )}
      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-xs tracking-widest">
        {item.alt}
      </p>
    </div>
  );
}

// ── Main export ────────────────────────────────────────────────────────────────
interface GalleryGridProps {
  maxShow?:    number;
  showFilter?: boolean;
}

export default function GalleryGrid({ maxShow = 12, showFilter = true }: GalleryGridProps) {
  const [active,   setActive]   = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = (active === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.category === active)
  ).slice(0, maxShow);

  const handleNav = (dir: number) =>
    setLightbox(p => p === null ? null : Math.max(0, Math.min(filtered.length - 1, p + dir)));

  return (
    <div>
      {showFilter && (
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`text-[10px] tracking-[0.2em] uppercase font-medium px-5 py-2
                transition-all duration-300 border
                ${active === cat
                  ? "bg-[#1A1714] border-[#1A1714] text-white"
                  : "border-[#D4C4B0] text-[#6B6560] hover:border-[#1A1714] hover:text-[#1A1714]"}`}>
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
        {filtered.map((item, idx) => (
          <div key={item.id}
            className="break-inside-avoid img-zoom cursor-pointer group"
            onClick={() => setLightbox(idx)}>
            <div className="relative overflow-hidden">
              <img src={item.thumb} alt={item.alt}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ aspectRatio: ASPECT[item.span] }} />
              <div className="absolute inset-0 bg-[#1A1714]/50 opacity-0 group-hover:opacity-100
                transition-opacity duration-400 flex items-end p-4">
                <div>
                  <p className="text-[9px] tracking-[0.2em] uppercase text-[#D4AF68]">{item.category}</p>
                  <p className="text-xs text-white font-light mt-0.5">{item.alt}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {lightbox !== null && (
        <Lightbox items={filtered} index={lightbox}
          onClose={() => setLightbox(null)} onNav={handleNav} />
      )}
    </div>
  );
}
