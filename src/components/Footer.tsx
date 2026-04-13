// src/components/Footer.tsx
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { label: "Weddings",          href: "/weddings"      },
  { label: "Accommodation",     href: "/accommodation" },
  { label: "Dining",            href: "/dining"        },
  { label: "Meetings & Events", href: "/meetings"      },
  { label: "Packages",          href: "/packages"      },
  { label: "Gallery",           href: "/gallery"       },
];

export default function Footer() {
  return (
    <footer className="bg-[#1A1714] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="lg:col-span-1">
          {/* REPLACE: <img src="/logo.png" className="h-10 mb-4" alt="Kasturi Bagh" /> */}
          <div style={{ fontFamily: "var(--font-display)" }}
            className="text-2xl font-light tracking-widest text-white mb-1">
            KASTURI BAGH
          </div>
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#B8963E] mb-5">
            Luxury Wedding Resort · Jaipur
          </p>
          {/* TODO: Replace with API/CMS settings data */}
          <p className="text-sm text-white/50 font-light leading-relaxed mb-6">
            Infront of St. Mary Convent School,<br />
            Village Tilawala, Airport Road,<br />
            Jagatpura, Jaipur — 302017<br />
            Rajasthan, India
          </p>
          <div className="flex gap-4">
            {["In","Fb","Yt","Pi"].map(s => (
              <a key={s} href="#" aria-label={s}
                className="text-white/30 hover:text-[#D4AF68] transition-colors text-xs tracking-wide">
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#B8963E] font-medium mb-5">Explore</p>
          <ul className="space-y-3">
            {NAV_LINKS.map(l => (
              <li key={l.href}>
                <Link to={l.href} className="text-sm text-white/50 hover:text-white transition-colors font-light nav-link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact — TODO: Replace with GET /api/settings */}
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#B8963E] font-medium mb-5">Contact Us</p>
          <ul className="space-y-3 text-sm text-white/50 font-light">
            <li><a href="tel:+919672396666" className="hover:text-white transition-colors">+91 96723 96666</a></li>
            <li><a href="tel:+919672396666" className="hover:text-white transition-colors">+91 96723 96666 (WhatsApp)</a></li>
            <li><a href="mailto:weddings@kasturibagh.com" className="hover:text-white transition-colors">weddings@kasturibagh.com</a></li>
            <li><a href="mailto:info@kasturibagh.com" className="hover:text-white transition-colors">info@kasturibagh.com</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#B8963E] font-medium mb-5">Stay Inspired</p>
          <p className="text-sm text-white/50 font-light mb-4 leading-relaxed">
            Receive wedding inspiration, seasonal offers, and estate news.
          </p>
          <div className="flex flex-col gap-2">
            {/* TODO: wire to POST /api/newsletter */}
            <input type="email" placeholder="Your email address"
              className="w-full px-4 py-2.5 bg-white/5 border border-white/15
                text-sm text-white placeholder-white/30 focus:outline-none
                focus:border-[#B8963E] transition-colors" />
            <button className="text-xs tracking-[0.2em] uppercase font-medium py-2.5
              bg-[#B8963E] hover:bg-[#D4AF68] text-white transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="h-px bg-white/10 mx-6 lg:mx-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-[11px] text-white/30 font-light tracking-wide">
          © {new Date().getFullYear()} Kasturi Bagh. All rights reserved.
        </p>
        <div className="flex gap-6 text-[11px] text-white/30">
          <Link to="/privacy" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
          <Link to="/terms"   className="hover:text-white/60 transition-colors">Terms</Link>
          <Link to="/sitemap" className="hover:text-white/60 transition-colors">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
}
