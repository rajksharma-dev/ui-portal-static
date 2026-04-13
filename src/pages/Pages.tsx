// src/pages/Pages.tsx
// All remaining pages: Weddings, Accommodation, Meetings, Dining, Packages, Gallery, Contact
import HeroSection, { HERO_IMAGES } from "../components/HeroSection";
import VenueCards                    from "../components/VenueCards";
import RoomCards                     from "../components/RoomCards";
import CTASection                    from "../components/CTASection";
import InquiryForm                   from "../components/InquiryForm";
import GalleryGrid                   from "../components/GalleryGrid";
import { Link }                      from "react-router-dom";

// ─────────────────────────────────────────────────────────────────────────────
// WEDDINGS
// ─────────────────────────────────────────────────────────────────────────────
interface Ceremony { name: string; img: string; desc: string; }
const CEREMONIES: Ceremony[] = [
  { name:"Mehendi",   img:"https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=400&q=75", desc:"Open lawns, vibrant décor, live music"              },
  { name:"Haldi",     img:"https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=75", desc:"Private garden settings with floral ceilings"       },
  { name:"Sangeet",   img:"https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&q=75", desc:"Full AV stage, dance floors, special effects"       },
  { name:"Ceremony",  img:"https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=75", desc:"Mandap setup, fire pit, traditional rituals"        },
  { name:"Reception", img:"https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=400&q=75", desc:"Grand ballroom, gourmet banquet, live band"           },
];
function CeremoniesStrip() {
  return (
    <section className="py-20 bg-[#1A1714] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-10">
        <div className="gold-rule max-w-[180px] mb-5" />
        <h2 style={{ fontFamily:"var(--font-display)" }} className="text-4xl font-light text-white">
          Every Ceremony, Perfected
        </h2>
      </div>
      <div className="flex gap-4 px-6 lg:px-10 overflow-x-auto pb-4 snap-x">
        {CEREMONIES.map(c => (
          <div key={c.name} className="min-w-[260px] snap-start group">
            <div className="img-zoom overflow-hidden aspect-[3/4] mb-4">
              <img src={c.img} alt={c.name} className="w-full h-full object-cover" />
            </div>
            <p style={{ fontFamily:"var(--font-display)" }} className="text-xl font-light text-[#D4AF68] mb-1">{c.name}</p>
            <p className="text-xs text-white/50 font-light">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Weddings() {
  return (
    <div className="page-enter">
      <HeroSection image={HERO_IMAGES.weddings} eyebrow="Destination Weddings"
        headline={<>Your Royal<br/>Wedding Awaits</>}
        subheadline="Multiple iconic venues across our Jaipur estate. Your perfect setting is here."
        ctaLabel="Request Proposal" ctaHref="/contact#inquiry" />
      <CeremoniesStrip />
      <VenueCards title="Wedding Venues" subtitle="Choose your canvas. We create the masterpiece." />
      <section className="py-20 px-6 lg:px-10 max-w-3xl mx-auto" id="inquiry">
        <div className="text-center mb-12">
          <div className="gold-rule mb-5 max-w-[180px] mx-auto" />
          <h2 style={{ fontFamily:"var(--font-display)" }} className="text-4xl font-light text-[#1A1714]">Begin Planning</h2>
        </div>
        <InquiryForm />
      </section>
      <CTASection eyebrow="Wedding Packages" headline={"Curated packages\nstarting ₹15 Lakhs"}
        primaryCta={{ label:"View Packages", href:"/packages" }} stats={[]} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ACCOMMODATION
// ─────────────────────────────────────────────────────────────────────────────
interface Amenity { icon: string; name: string; desc: string; }
const AMENITIES: Amenity[] = [
  { icon:"🏊", name:"Infinity Pool",      desc:"Heated, 50-metre resort pool"            },
  { icon:"💆", name:"Ayurveda Spa",       desc:"Full-service spa with 12 treatment rooms" },
  { icon:"🏋", name:"Fitness Centre",     desc:"24hr gym with personal trainers"          },
  { icon:"🍽️", name:"In-room Dining",    desc:"24hr menu by our executive chef"          },
  { icon:"🚗", name:"Valet & Transfers", desc:"Airport pickups in luxury vehicles"        },
  { icon:"🌿", name:"Heritage Gardens",  desc:"Lush resort grounds, morning yoga, walking paths"  },
];
export function Accommodation() {
  return (
    <div className="page-enter">
      <HeroSection image={HERO_IMAGES.accommodation} eyebrow="Stay With Us"
        headline={<>Rooms That<br/>Tell Stories</>}
        subheadline="Luxurious rooms and suites — crafted for comfort after a day of celebrations."
        ctaLabel="Check Availability" ctaHref="/contact" height="80vh" />
      <RoomCards title="Rooms & Suites" subtitle="Each crafted for a distinct experience." maxShow={6} />
      <section className="py-20 bg-[#FAF7F2] px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="gold-rule mb-5 max-w-[180px] mx-auto" />
            <h2 style={{ fontFamily:"var(--font-display)" }} className="text-4xl font-light text-[#1A1714]">Resort Amenities</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {AMENITIES.map(a => (
              <div key={a.name} className="bg-white p-6 border border-[#EDE4D8] hover:border-[#B8963E] transition-colors">
                <span className="text-2xl mb-3 block">{a.icon}</span>
                <p className="text-sm font-medium text-[#1A1714] mb-1">{a.name}</p>
                <p className="text-xs text-[#6B6560] font-light">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection eyebrow="Group Bookings" headline={"Block bookings for\nwedding guests"}
        body="Exclusive rates for wedding parties booking 10+ rooms."
        primaryCta={{ label:"Request Block Rates", href:"/contact" }} stats={[]} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MEETINGS
// ─────────────────────────────────────────────────────────────────────────────
interface MeetingSpace { name: string; capacity: string; area: string; features: string[]; image: string; }
// TODO: Replace with API data — GET /api/meeting-spaces
const MEETING_SPACES: MeetingSpace[] = [
  { name:"Grand Events Hall",     capacity:"150 theatre / 100 classroom / 60 boardroom", area:"2,800 sq ft", features:["Full AV","Video conferencing","Breakout space","Dedicated staff"],     image:"https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80" },
  { name:"Kasturi Boardroom",     capacity:"16 boardroom style",                          area:"560 sq ft",   features:["75\" display","VC system","Whiteboard","Catering included"],           image:"https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=700&q=80" },
  { name:"Garden Breakout Terrace",capacity:"35 cabaret style",                           area:"800 sq ft",   features:["Natural light","Garden access","Flexible furniture","High-speed Wi-Fi"],image:"https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?w=700&q=80" },
];
export function Meetings() {
  return (
    <div className="page-enter">
      <HeroSection image={HERO_IMAGES.meetings} eyebrow="Meetings & Events"
        headline={<>Inspire Your<br/>Team Here</>}
        subheadline="State-of-the-art conference facilities within a luxury resort."
        ctaLabel="Request AV Specs" ctaHref="/contact" height="80vh" />
      <section className="py-20 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="gold-rule mb-5 max-w-[180px] mx-auto" />
          <h2 style={{ fontFamily:"var(--font-display)" }} className="text-4xl font-light text-[#1A1714]">Meeting Spaces</h2>
        </div>
        <div className="space-y-12">
          {MEETING_SPACES.map((s, i) => (
            <div key={s.name} className="grid lg:grid-cols-2 gap-0">
              <div className={`img-zoom overflow-hidden ${i % 2 !== 0 ? "lg:order-last" : ""}`}>
                <img src={s.image} alt={s.name} className="w-full h-72 lg:h-full object-cover" />
              </div>
              <div className="bg-white p-10 lg:p-14 flex flex-col justify-center border border-[#EDE4D8]">
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#B8963E] mb-2">{s.area}</p>
                <h3 style={{ fontFamily:"var(--font-display)" }} className="text-3xl font-light text-[#1A1714] mb-2">{s.name}</h3>
                <p className="text-xs text-[#6B6560] mb-6 flex items-center gap-2">
                  <span className="w-4 h-px bg-[#B8963E]" />{s.capacity}
                </p>
                <ul className="grid grid-cols-2 gap-2 mb-8">
                  {s.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-[#6B6560]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B8963E]" />{f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="inline-block text-xs tracking-[0.2em] uppercase font-medium
                  px-6 py-3 border border-[#1A1714] text-[#1A1714] hover:bg-[#1A1714] hover:text-white transition-all w-fit">
                  Enquire
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CTASection eyebrow="Corporate Retreats" headline={"Combine work\nwith wellness"} stats={[]} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DINING
// ─────────────────────────────────────────────────────────────────────────────
interface Restaurant { name: string; cuisine: string; seats: number; timing: string; desc: string; image: string; badge: string | null; }
// TODO: Replace with API data — GET /api/restaurants
const RESTAURANTS: Restaurant[] = [
  { name:"Kesariya — Fine Dining",  cuisine:"Rajasthani & Pan-Indian",  seats:100, timing:"7:00 PM – 11:00 PM", desc:"Our signature fine-dine restaurant celebrating Rajasthan's rich culinary heritage — from laal maas to dal baati, elevated for the modern palate.",           badge:"Signature",    image:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80" },
  { name:"Bagh Café",               cuisine:"All-Day Multi-cuisine",    seats:70,  timing:"7:00 AM – 10:00 PM", desc:"Alfresco café in the resort gardens, serving hearty breakfasts, casual lunches, and evening chai — the perfect retreat between wedding functions.",          badge:null,           image:"https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=700&q=80" },
  { name:"Sundowner Bar & Lounge",  cuisine:"Cocktails & Finger Food",  seats:40,  timing:"4:00 PM – 1:00 AM",  desc:"Open-air lounge bar serving craft cocktails, local spirits, and curated small plates — ideal for the wedding-eve celebrations with a Jaipur sunset backdrop.", badge:"Rooftop Vibes", image:"https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=700&q=80" },
  { name:"Private Dining Pavilion", cuisine:"Custom Private Dining",    seats:14,  timing:"By Reservation",     desc:"An exclusive private dining pavilion for the wedding couple and close family — custom menus, personal butler, and décor by our in-house team.",               badge:"Exclusive",     image:"https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=700&q=80" },
];
export function Dining() {
  return (
    <div className="page-enter">
      <HeroSection image={HERO_IMAGES.dining} eyebrow="Dining"
        headline={<>A Feast for<br/>Every Occasion</>}
        subheadline="Four restaurants, one bar, and a dedicated wedding banquet kitchen."
        ctaLabel="Reserve a Table" ctaHref="/contact" height="80vh" />
      <section className="py-20 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="gold-rule mb-5 max-w-[180px] mx-auto" />
          <h2 style={{ fontFamily:"var(--font-display)" }} className="text-4xl font-light text-[#1A1714]">Our Restaurants</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {RESTAURANTS.map(r => (
            <div key={r.name} className="group bg-white border border-[#EDE4D8] hover:border-[#B8963E] overflow-hidden transition-colors">
              <div className="relative img-zoom">
                <img src={r.image} alt={r.name} className="w-full h-56 object-cover" />
                {r.badge && (
                  <span className="absolute top-4 right-4 bg-[#B8963E] text-white text-[9px] tracking-[0.15em] uppercase px-3 py-1.5">
                    {r.badge}
                  </span>
                )}
              </div>
              <div className="p-7">
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#B8963E] mb-1">{r.cuisine}</p>
                <h3 style={{ fontFamily:"var(--font-display)" }} className="text-2xl font-light text-[#1A1714] mb-2">{r.name}</h3>
                <div className="flex gap-5 text-xs text-[#6B6560] mb-4">
                  <span>Seats {r.seats}</span><span>·</span><span>{r.timing}</span>
                </div>
                <p className="text-sm text-[#6B6560] font-light leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CTASection eyebrow="Wedding Banquets" headline={"Custom menus for\nyour celebrations"} stats={[]} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PACKAGES
// ─────────────────────────────────────────────────────────────────────────────
interface Package { name:string; tagline:string; price:string; nights:string; guests:string; badge:string|null; badgeBg:string; includes:string[]; image:string; }
// TODO: Replace with API data — GET /api/packages
const PACKAGES: Package[] = [
  { name:"The Grand Kasturi Wedding",  tagline:"Our most complete Jaipur destination wedding",     price:"On Request",    nights:"4 Nights / 5 Days", guests:"Up to 700 guests",  badge:"Most Popular", badgeBg:"bg-[#B8963E]", includes:["All venues for 4 days","Full accommodation block","5 ceremony setups","All-inclusive catering","Décor & florals","Photography & video","Live entertainment","Dedicated coordinator","Airport road connectivity"], image:"https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=80" },
  { name:"The Heritage Jaipur Affair", tagline:"Intimate celebrations in our heritage pavilion",   price:"On Request",    nights:"2 Nights / 3 Days", guests:"Up to 300 guests",  badge:null,           badgeBg:"",            includes:["Heritage Durbar Pavilion + Lawn","Room block booking","3 ceremony setups","Curated Rajasthani banquet","Mandap & décor","Dedicated coordinator","Welcome hampers"],                                                                                                      image:"https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=700&q=80" },
  { name:"The Intimate Vows",          tagline:"Small, personal and utterly memorable",            price:"On Request",    nights:"1 Night / 2 Days",  guests:"Up to 75 guests",   badge:"Best Value",   badgeBg:"bg-[#1A1714]",includes:["Pool Terrace Lounge","Deluxe room block","1 ceremony setup","Private chef dinner","Floral décor","Coordinator on-site","Couple photoshoot"],                                                                                                              image:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80" },
];
export function Packages() {
  return (
    <div className="page-enter">
      <HeroSection image={HERO_IMAGES.packages} eyebrow="Wedding Packages"
        headline={<>Find Your<br/>Perfect Package</>}
        subheadline="Three curated packages — or let us build something entirely bespoke for you."
        ctaLabel="Custom Quote" ctaHref="/contact" height="70vh" />
      <section className="py-20 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="gold-rule mb-5 max-w-[180px] mx-auto" />
          <h2 style={{ fontFamily:"var(--font-display)" }} className="text-4xl font-light text-[#1A1714] mb-4">Wedding Packages</h2>
          <p className="text-[#6B6560] font-light max-w-md mx-auto">All packages are fully customisable. Prices vary by season.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          {PACKAGES.map(pkg => (
            <div key={pkg.name} className="bg-white border border-[#EDE4D8] hover:border-[#B8963E] overflow-hidden transition-all group hover:shadow-xl">
              <div className="relative img-zoom">
                <img src={pkg.image} alt={pkg.name} className="w-full h-52 object-cover" />
                {pkg.badge && (
                  <span className={`absolute top-4 left-4 ${pkg.badgeBg} text-white text-[9px] tracking-[0.15em] uppercase px-3 py-1.5`}>
                    {pkg.badge}
                  </span>
                )}
              </div>
              <div className="p-7">
                <h3 style={{ fontFamily:"var(--font-display)" }} className="text-2xl font-light text-[#1A1714] mb-1">{pkg.name}</h3>
                <p className="text-xs text-[#6B6560] font-light mb-4">{pkg.tagline}</p>
                <div className="flex gap-4 pb-4 mb-5 border-b border-[#EDE4D8] text-xs">
                  <div><p className="text-[#B8963E] font-medium mb-0.5">Price</p><p className="text-[#1A1714]">{pkg.price}</p></div>
                  <div><p className="text-[#B8963E] font-medium mb-0.5">Duration</p><p className="text-[#1A1714]">{pkg.nights}</p></div>
                  <div><p className="text-[#B8963E] font-medium mb-0.5">Guests</p><p className="text-[#1A1714]">{pkg.guests}</p></div>
                </div>
                <ul className="space-y-2 mb-7">
                  {pkg.includes.map(i => (
                    <li key={i} className="flex items-center gap-2 text-xs text-[#6B6560]">
                      <span className="w-1 h-1 rounded-full bg-[#B8963E] shrink-0" />{i}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="block text-center text-xs tracking-[0.2em] uppercase font-medium
                  py-3 border border-[#1A1714] text-[#1A1714] hover:bg-[#1A1714] hover:text-white transition-all duration-300">
                  Enquire About This Package
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-14 p-10 border border-[#B8963E] border-dashed">
          <p style={{ fontFamily:"var(--font-display)" }} className="text-2xl font-light text-[#1A1714] mb-3">
            Need something bespoke?
          </p>
          <p className="text-[#6B6560] font-light text-sm mb-6 max-w-md mx-auto">
            Our wedding team builds fully custom packages around your vision.
          </p>
          <Link to="/contact" className="inline-block text-xs tracking-[0.2em] uppercase font-medium
            px-8 py-3.5 bg-[#B8963E] hover:bg-[#D4AF68] text-white transition-all duration-300">
            Request Custom Proposal
          </Link>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// GALLERY
// ─────────────────────────────────────────────────────────────────────────────
export function Gallery() {
  return (
    <div className="page-enter">
      <HeroSection image={HERO_IMAGES.gallery} eyebrow="Gallery"
        headline={<>Memories<br/>in Frame</>}
        subheadline="A glimpse into the celebrations, spaces, and moments that define Kasturi Bagh."
        ctaLabel="Plan Your Event" ctaHref="/contact" height="70vh" />
      <section className="py-20 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="gold-rule mb-5 max-w-[180px] mx-auto" />
          <h2 style={{ fontFamily:"var(--font-display)" }} className="text-4xl font-light text-[#1A1714] mb-4">Our Gallery</h2>
        </div>
        <GalleryGrid maxShow={12} showFilter={true} />
      </section>
      <CTASection eyebrow="Your Wedding" headline={"Your story belongs\nin our gallery"} stats={[]} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONTACT
// ─────────────────────────────────────────────────────────────────────────────
interface ContactDetail { label: string; value: string; }
// TODO: Replace with API/CMS settings data — GET /api/settings
const CONTACT_DETAILS: ContactDetail[] = [
  { label:"Address",          value:"Infront of St. Mary Convent School, Village Tilawala, Airport Road, Jagatpura, Jaipur — 302017" },
  { label:"Weddings",         value:"+91 96723 96666 · weddings@kasturibagh.com"                                                      },
  { label:"Reservations",     value:"+91 96723 96666 · info@kasturibagh.com"                                                          },
  { label:"Corporate Events", value:"+91 96723 96666 · events@kasturibagh.com"                                                        },
  { label:"Hours",            value:"Daily 9:00 AM – 8:00 PM IST"                                                                     },
];
export function Contact() {
  return (
    <div className="page-enter">
      <HeroSection image={HERO_IMAGES.contact} eyebrow="Contact Us"
        headline={<>Let's Start<br/>Planning</>}
        subheadline="Our team is available Monday – Sunday, 9 AM to 8 PM IST."
        ctaLabel="Scroll to Form" ctaHref="#inquiry" height="65vh" />
      <section className="py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <div className="gold-rule mb-6 max-w-[160px]" />
            <h2 style={{ fontFamily:"var(--font-display)" }} className="text-4xl font-light text-[#1A1714] mb-8">Find Us</h2>
            <div className="space-y-6 mb-10">
              {CONTACT_DETAILS.map(item => (
                <div key={item.label} className="flex gap-5">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#B8963E] font-medium w-28 shrink-0 pt-0.5">{item.label}</p>
                  <p className="text-sm text-[#6B6560] font-light leading-relaxed">{item.value}</p>
                </div>
              ))}
            </div>
            {/* TODO: Replace with Google Maps iframe embed */}
            <div className="w-full h-64 bg-[#EDE4D8] flex items-center justify-center border border-[#D4C4B0]">
              <div className="text-center">
                <p className="text-[#B8963E] text-2xl mb-2">📍</p>
                <p className="text-xs text-[#6B6560] tracking-widest uppercase">Google Maps Embed Here</p>
                <p className="text-[10px] text-[#B0A89F] mt-1">Replace with &lt;iframe&gt; from Google Maps</p>
              </div>
            </div>
          </div>
          <div id="inquiry">
            <div className="gold-rule mb-6 max-w-[160px]" />
            <h2 style={{ fontFamily:"var(--font-display)" }} className="text-4xl font-light text-[#1A1714] mb-8">Send an Enquiry</h2>
            <InquiryForm compact={true} />
          </div>
        </div>
      </section>
    </div>
  );
}
