// src/components/RoomCards.tsx
import { Link } from "react-router-dom";

interface Room {
  id:          number;
  name:        string;
  type:        string;
  size:        string;
  occupancy:   string;
  rate:        string;
  description: string;
  image:       string;
  imageAlt:    string;
  amenities:   string[];
  badge:       string | null;
  slug:        string;
}

// TODO: Replace with API call — GET /api/rooms
const ROOMS: Room[] = [
  { id:1, name:"Kasturi Presidential Suite", type:"Signature Suite",  size:"1,200 sq ft", occupancy:"Up to 4 guests", rate:"On Request",  description:"Our crown jewel — spacious heritage suite with private sit-out, butler service, luxurious décor, and panoramic resort views. Perfect for the wedding couple.", image:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80", imageAlt:"Presidential Suite",   amenities:["Private Sit-out","Butler Service","King Bedroom","Heritage Décor","Resort View"],  badge:"Most Popular",    slug:"/accommodation#presidential" },
  { id:2, name:"Garden Cottage Suite",       type:"Private Villa",    size:"850 sq ft",   occupancy:"Up to 3 guests", rate:"On Request",  description:"A standalone cottage nestled among resort gardens — private verandah, garden-facing windows, and direct access to the lawn. Ideal for the bridal party.", image:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80", imageAlt:"Garden Cottage",       amenities:["Private Verandah","Garden Access","King Bed","Espresso Machine"],                 badge:"Bridal Favourite", slug:"/accommodation#cottage"      },
  { id:3, name:"Deluxe Pool View Room",      type:"Deluxe Room",      size:"480 sq ft",   occupancy:"2 guests",       rate:"On Request",  description:"Elegantly appointed room with a private balcony overlooking the resort pool — warm Rajasthani interiors, plush beds, and premium bath amenities.",         image:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80", imageAlt:"Deluxe Pool View",     amenities:["Pool View","King / Twin Bed","Rain Shower","Work Desk"],                          badge:null,               slug:"/accommodation#deluxe"       },
  { id:4, name:"Heritage Jaipur Room",       type:"Heritage Category",size:"440 sq ft",   occupancy:"2 guests",       rate:"On Request",  description:"Inspired by classic Jaipur architecture — arched doorways, hand-painted Jaipuri block-print walls, and a private balcony with garden views.",            image:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80", imageAlt:"Heritage Room",        amenities:["Garden Balcony","Jaipuri Décor","King Bed","Premium Toiletries"],                 badge:null,               slug:"/accommodation#heritage"     },
  { id:5, name:"Family Celebration Suite",   type:"Family Suite",     size:"720 sq ft",   occupancy:"Up to 5 guests", rate:"On Request",  description:"Two interconnecting bedrooms with a shared lounge — thoughtfully designed for families attending multi-day wedding celebrations at Kasturi Bagh.",    image:"https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80", imageAlt:"Family Suite",         amenities:["2 Interconnected Rooms","Living Area","Kitchenette","Kids Welcome"],              badge:"Family Pick",      slug:"/accommodation#family"       },
  { id:6, name:"Classic Resort Room",        type:"Classic Room",     size:"360 sq ft",   occupancy:"2 guests",       rate:"On Request",  description:"Comfortable, well-appointed rooms with garden or courtyard views — the ideal stay for wedding guests seeking value without compromise on quality.",  image:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", imageAlt:"Classic Room",         amenities:["Garden / Courtyard View","Queen Bed","Shower","Smart TV"],                        badge:null,               slug:"/accommodation#classic"      },
];

function RoomCard({ room }: { room: Room }) {
  return (
    <div className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
      <div className="relative img-zoom overflow-hidden">
        <div className="aspect-[3/2]">
          <img src={room.image} alt={room.imageAlt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
        {room.badge && (
          <div className="absolute top-4 right-4 bg-[#B8963E] text-white text-[9px]
            tracking-[0.15em] uppercase px-3 py-1.5 font-medium">
            {room.badge}
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1A1714]/90
          to-transparent py-5 px-5 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
          <p style={{ fontFamily: "var(--font-display)" }} className="text-xl text-white font-light">
            {room.rate}
          </p>
        </div>
      </div>
      <div className="p-6">
        <p className="text-[10px] tracking-[0.25em] uppercase text-[#B8963E] font-medium mb-1.5">{room.type}</p>
        <h3 style={{ fontFamily: "var(--font-display)" }}
          className="text-2xl font-light text-[#1A1714] mb-3">{room.name}</h3>
        <div className="flex gap-5 mb-4 pb-4 border-b border-[#EDE4D8]">
          <div className="text-center">
            <p className="text-[9px] tracking-widest uppercase text-[#B8963E] mb-0.5">Size</p>
            <p className="text-xs font-medium text-[#1A1714]">{room.size}</p>
          </div>
          <div className="text-center">
            <p className="text-[9px] tracking-widest uppercase text-[#B8963E] mb-0.5">Guests</p>
            <p className="text-xs font-medium text-[#1A1714]">{room.occupancy}</p>
          </div>
        </div>
        <p className="text-sm text-[#6B6560] font-light leading-relaxed mb-4 line-clamp-2">{room.description}</p>
        <ul className="grid grid-cols-2 gap-1.5 mb-5">
          {room.amenities.slice(0, 4).map(a => (
            <li key={a} className="flex items-center gap-1.5 text-xs text-[#6B6560]">
              <span className="w-1 h-1 rounded-full bg-[#B8963E] shrink-0" />{a}
            </li>
          ))}
        </ul>
        <Link to={room.slug}
          className="block text-center text-xs tracking-[0.2em] uppercase font-medium
            py-3 border border-[#1A1714] text-[#1A1714] hover:bg-[#1A1714] hover:text-white transition-all duration-300">
          View Room
        </Link>
      </div>
    </div>
  );
}

interface RoomCardsProps {
  title?:   string;
  subtitle?: string;
  filter?:  string | null;
  maxShow?: number;
}

export default function RoomCards({
  title    = "Accommodation",
  subtitle = "Luxurious rooms and suites for every guest — from the bridal party to your families.",
  filter   = null,
  maxShow  = 6,
}: RoomCardsProps) {
  const displayed = (filter
    ? ROOMS.filter(r => r.type.includes(filter))
    : ROOMS
  ).slice(0, maxShow);

  return (
    <section className="py-20 px-6 lg:px-10 max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <div className="gold-rule mb-5 max-w-[200px] mx-auto" />
        <h2 style={{ fontFamily: "var(--font-display)" }}
          className="text-4xl lg:text-5xl font-light text-[#1A1714] mb-4">{title}</h2>
        <p className="text-[#6B6560] font-light max-w-md mx-auto">{subtitle}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {displayed.map(r => <RoomCard key={r.id} room={r} />)}
      </div>
      <div className="text-center mt-12">
        <Link to="/accommodation"
          className="inline-block text-xs tracking-[0.2em] uppercase font-medium text-[#B8963E]
            border border-[#B8963E] px-8 py-3 hover:bg-[#B8963E] hover:text-white transition-all duration-300">
          View All Rooms &amp; Suites
        </Link>
      </div>
    </section>
  );
}
