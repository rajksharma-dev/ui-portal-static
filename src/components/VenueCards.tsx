// src/components/VenueCards.tsx
import { Link } from "react-router-dom";

interface Venue {
  id:          number;
  name:        string;
  type:        string;
  capacity:    string;
  description: string;
  image:       string;
  slug:        string;
  tags:        string[];
  highlight:   string;
}

// TODO: Replace with API call — GET /api/venues
const VENUES: Venue[] = [
  { id:1, name:"Kasturi Grand Hall",       type:"Indoor Banquet Hall",     capacity:"Up to 700 guests",    description:"Our showpiece air-conditioned banquet hall — soaring ceilings, elegant chandeliers, and bespoke wedding stage backdrops that transform for every celebration.",               image:"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80", slug:"/weddings#grand-hall",   tags:["Wedding","Reception","Corporate Gala"],   highlight:"Grand stage & chandelier ceiling"   },
  { id:2, name:"Bagh Garden Lawn",         type:"Outdoor Garden Lawn",     capacity:"Up to 1,000 guests",  description:"A sprawling open-sky lawn framed by manicured greenery and fairy-light canopies — Jaipur's most beautiful setting for starlit weddings and lively Sangeet nights.",           image:"https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80", slug:"/weddings#garden-lawn",  tags:["Wedding Ceremony","Outdoor","Sangeet"],  highlight:"Open sky starlit setting"           },
  { id:3, name:"Pool Terrace Lounge",      type:"Poolside Terrace",        capacity:"Up to 250 guests",    description:"A chic poolside terrace ideal for intimate cocktail evenings, Mehndi ceremonies, and sundowner receptions with warm Jaipur skies as the backdrop.",                          image:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", slug:"/weddings#pool-terrace", tags:["Cocktails","Mehndi","Intimate"],          highlight:"Poolside sunset setting"            },
  { id:4, name:"Heritage Durbar Pavilion", type:"Heritage Banquet",        capacity:"Up to 400 guests",    description:"Draped in traditional Rajasthani motifs, jharokha arches, and marigold installations — the perfect canvas for traditional ceremonies and grand Baraat arrivals.",             image:"https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=800&q=80", slug:"/weddings#durbar",       tags:["Traditional","Heritage","Wedding"],      highlight:"Rajasthani heritage décor"          },
  { id:5, name:"Conference & Events Hall", type:"Meetings & Conferences",  capacity:"Up to 150 delegates", description:"Fully equipped hall with modern AV, flexible seating, and breakout space — ideal for corporate events near Jaipur International Airport.",                                    image:"https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", slug:"/meetings",              tags:["Conference","Corporate","Training"],     highlight:"5 min from Jaipur Airport"          },
  { id:6, name:"Mehndi & Haldi Lawn",     type:"Pre-Wedding Lawn",        capacity:"Up to 500 guests",    description:"Dedicated intimate lawn with vibrant floral canopies, dhol space, and colourful décor setups — designed exclusively for pre-wedding festivities.",                            image:"https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=800&q=80", slug:"/weddings#mehndi",       tags:["Pre-wedding","Mehndi","Haldi"],           highlight:"Dedicated pre-wedding celebrations"},
];

function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Link to={venue.slug}
      className="group relative block bg-white overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
      <div className="img-zoom aspect-[4/3] overflow-hidden">
        <img src={venue.image} alt={venue.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
        {venue.tags.slice(0, 2).map(t => (
          <span key={t} className="text-[9px] tracking-[0.15em] uppercase px-2.5 py-1
            bg-[#1A1714]/70 backdrop-blur-sm text-white font-medium">{t}</span>
        ))}
      </div>
      <div className="p-6">
        <p className="text-[10px] tracking-[0.25em] uppercase text-[#B8963E] font-medium mb-2">{venue.type}</p>
        <h3 style={{ fontFamily: "var(--font-display)" }}
          className="text-2xl font-light text-[#1A1714] mb-2 group-hover:text-[#B8963E] transition-colors">
          {venue.name}
        </h3>
        <p className="text-xs tracking-wide text-[#6B6560] mb-3 flex items-center gap-2">
          <span className="w-4 h-px bg-[#B8963E] inline-block" />{venue.capacity}
        </p>
        <p className="text-sm text-[#6B6560] leading-relaxed line-clamp-2 font-light">{venue.description}</p>
        <div className="mt-4 flex items-center gap-2 text-[#B8963E] text-xs font-medium
          opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          {venue.highlight}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-0.5 bg-[#B8963E] transition-all duration-500" />
    </Link>
  );
}

interface VenueCardsProps {
  title?:     string;
  subtitle?:  string;
  filter?:    string | null;
  maxShow?:   number;
  showTitle?: boolean;
}

export default function VenueCards({
  title     = "Our Venues",
  subtitle  = "Seven distinct spaces. One unforgettable estate.",
  filter    = null,
  maxShow   = 6,
  showTitle = true,
}: VenueCardsProps) {
  const displayed = (filter
    ? VENUES.filter(v => v.tags.includes(filter))
    : VENUES
  ).slice(0, maxShow);

  return (
    <section className="py-20 px-6 lg:px-10 max-w-7xl mx-auto">
      {showTitle && (
        <div className="text-center mb-14">
          <div className="gold-rule mb-5 max-w-[200px] mx-auto" />
          <h2 style={{ fontFamily: "var(--font-display)" }}
            className="text-4xl lg:text-5xl font-light text-[#1A1714] mb-4">{title}</h2>
          <p className="text-[#6B6560] font-light max-w-md mx-auto leading-relaxed">{subtitle}</p>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayed.map(v => <VenueCard key={v.id} venue={v} />)}
      </div>
      {displayed.length < VENUES.length && (
        <div className="text-center mt-12">
          <Link to="/weddings"
            className="inline-block text-xs tracking-[0.2em] uppercase font-medium text-[#B8963E]
              border border-[#B8963E] px-8 py-3 hover:bg-[#B8963E] hover:text-white transition-all duration-300">
            View All Venues
          </Link>
        </div>
      )}
    </section>
  );
}
