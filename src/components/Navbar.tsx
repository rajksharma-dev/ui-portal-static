// src/components/Navbar.tsx
import { useState, useEffect } from "react";
import { Link, useLocation }   from "react-router-dom";

interface NavLinkItem {
  label: string;
  href:  string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: "Weddings",      href: "/weddings"      },
  { label: "Accommodation", href: "/accommodation" },
  { label: "Meetings",      href: "/meetings"      },
  { label: "Dining",        href: "/dining"        },
  { label: "Packages",      href: "/packages"      },
  { label: "Gallery",       href: "/gallery"       },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const isHome = location.pathname === "/";

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome ? "bg-[#1A1714]/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

          {/* Logo / Brand — REPLACE: swap text with <img src="/logo.png" className="h-10"/> */}
          <Link to="/" className="flex flex-col leading-tight group">
            <span style={{ fontFamily: "var(--font-display)" }}
              className="text-2xl font-light tracking-widest text-white group-hover:text-[#D4AF68] transition-colors">
              {/*KASTURI BAGH*/}
              <img src="https://res.cloudinary.com/dl2keeucg/image/upload/v1775813989/KasturiBagh_Logo_V1_lqguzd.png" className="h-23 w-auto object-contain" draggable={false}/>
            </span>
            <span className="text-[9px] tracking-[0.35em] uppercase text-[#B8963E] font-medium">
              Luxury Wedding Resort · Jaipur
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <Link key={link.href} to={link.href}
                className={`nav-link text-xs tracking-[0.18em] uppercase font-medium transition-colors ${
                  location.pathname === link.href ? "text-[#D4AF68]" : "text-white/80 hover:text-white"
                }`}>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link to="/contact"
              className="text-xs tracking-[0.18em] uppercase font-medium px-5 py-2.5
                border border-[#B8963E] text-[#D4AF68] hover:bg-[#B8963E] hover:text-white
                transition-all duration-300">
              Enquire Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(p => !p)}
            className="lg:hidden flex flex-col gap-1.5 p-2" aria-label="Toggle menu">
            <span className={`block w-6 h-px bg-white transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-4 h-px bg-white transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-px bg-white transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile full-screen drawer */}
      <div className={`fixed inset-0 z-40 bg-[#1A1714] flex flex-col justify-center px-10
        transition-all duration-500 ease-in-out
        ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex flex-col gap-6">
          <div className="w-12 h-px bg-[#B8963E] mb-4" />
          {NAV_LINKS.map((link, i) => (
            <Link key={link.href} to={link.href}
              style={{
                fontFamily:  "var(--font-display)",
                opacity:     mobileOpen ? 1 : 0,
                transform:   mobileOpen ? "translateX(0)" : "translateX(-20px)",
                transition: `opacity 0.4s ease ${i * 60}ms, transform 0.4s ease ${i * 60}ms`,
              }}
              className="text-4xl font-light text-white hover:text-[#D4AF68] transition-colors">
              {link.label}
            </Link>
          ))}
          <div className="w-12 h-px bg-[#B8963E] mt-4" />
          <Link to="/contact"
            className="text-xs tracking-[0.2em] uppercase text-[#D4AF68] font-medium mt-2">
            Enquire Now →
          </Link>
        </div>
      </div>
    </>
  );
}
