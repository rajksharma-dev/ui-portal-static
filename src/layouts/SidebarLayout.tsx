// SidebarLayout.tsx
// The core shell for all authenticated pages.
// Desktop  → fixed 260px sidebar + scrollable content area
// Tablet   → collapsed 64px icon-only sidebar, hover to expand
// Mobile   → hidden sidebar, top bar with hamburger → full-screen drawer overlay
//
// Usage: wrap any authenticated page with <SidebarLayout />
// It reads the current route to highlight the active nav item automatically.

import { useState, useEffect, useContext, useRef } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

// ─────────────────────────────────────────────────────────────────────────────
// Nav structure
// ─────────────────────────────────────────────────────────────────────────────
interface NavChild { label: string; href: string }
interface NavItem  {
  key: string; label: string; href?: string;
  icon: React.ReactNode; children?: NavChild[];
  badge?: string;
}

const IconDashboard = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>
  </svg>
);
const IconVenue = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);
/* const IconCalendar = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);
const IconUsers = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const IconPackage = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
    <line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>
); */
const IconCustomers = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);
const IconReports = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6"  y1="20" x2="6"  y2="14"/>
    <line x1="2"  y1="20" x2="22" y2="20"/>
  </svg>
);
const IconSettings = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.07 4.93A10 10 0 1 0 4.93 19.07 10 10 0 0 0 19.07 4.93z"/>
  </svg>
);

const NAV: NavItem[] = [
  { key: "dashboard", label: "Dashboard", href: "/dashboard", icon: <IconDashboard /> },
  {
    key: "venue-services", label: "Venue Services", icon: <IconVenue />,
    children: [
      { label: "Manage Venues",   href: "/venue-services/venues"   },
      { label: "Bookings",        href: "/venue-services/bookings", },
      { label: "Staff",           href: "/venue-services/staff"    },
      { label: "Packages & Offers", href: "/venue-services/packages" },
    ],
  },
  { key: "customers", label: "Customers",   href: "/customers", icon: <IconCustomers />, badge: "Soon" },
  { key: "reports",   label: "Reports",     href: "/reports",   icon: <IconReports />,   badge: "Soon" },
];

const BOTTOM_NAV: NavItem[] = [
  { key: "settings", label: "Settings", href: "/settings", icon: <IconSettings /> },
];

// ─────────────────────────────────────────────────────────────────────────────
// Sidebar nav item
// ─────────────────────────────────────────────────────────────────────────────
function NavLink({
  item, expanded, onNavigate,
}: { item: NavItem; expanded: boolean; onNavigate: () => void }) {
  const location = useLocation();
  const [open, setOpen] = useState(() =>
    item.children?.some(c => location.pathname.startsWith(c.href)) ?? false
  );

  const isActive = item.href
    ? location.pathname === item.href
    : item.children?.some(c => location.pathname.startsWith(c.href)) ?? false;

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setOpen(p => !p)}
          title={!expanded ? item.label : undefined}
          className={[
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group",
            isActive
              ? "bg-teal-50 text-teal-700"
              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
          ].join(" ")}
        >
          <span className={`shrink-0 ${isActive ? "text-teal-600" : "text-gray-400 group-hover:text-gray-600"}`}>
            {item.icon}
          </span>
          {expanded && (
            <>
              <span className="flex-1 text-left truncate">{item.label}</span>
              <svg xmlns="http://www.w3.org/2000/svg"
                className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}
                strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </>
          )}
        </button>

        {/* Children */}
        {expanded && open && (
          <div className="ml-4 mt-0.5 pl-4 border-l-2 border-teal-100 space-y-0.5">
            {item.children.map(child => {
              const childActive = location.pathname === child.href ||
                location.pathname.startsWith(child.href + "/");
              return (
                <Link key={child.href} to={child.href} onClick={onNavigate}
                  className={[
                    "block px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-100",
                    childActive
                      ? "bg-teal-600 text-white"
                      : "text-gray-500 hover:text-teal-700 hover:bg-teal-50",
                  ].join(" ")}>
                  {child.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link to={item.href!} onClick={onNavigate} title={!expanded ? item.label : undefined}
      className={[
        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group",
        isActive
          ? "bg-teal-600 text-white shadow-sm shadow-teal-200"
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
      ].join(" ")}>
      <span className={`shrink-0 ${isActive ? "text-white" : "text-gray-400 group-hover:text-gray-600"}`}>
        {item.icon}
      </span>
      {expanded && <span className="truncate">{item.label}</span>}
      {expanded && item.badge && (
        <span className="ml-auto text-xs px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-400 font-medium">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Sidebar body (shared between desktop + mobile drawer)
// ─────────────────────────────────────────────────────────────────────────────
function SidebarBody({
  expanded, onNavigate,
}: { expanded: boolean; onNavigate: () => void }) {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    auth?.logout();
    navigate("/login");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center gap-2.5 px-4 py-5 ${expanded ? "" : "justify-center"}`}>
        <div className="w-8 h-8 rounded-xl bg-teal-600 flex items-center justify-center shrink-0 shadow-md shadow-teal-200">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24"
            fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        </div>
        {expanded && (
          <span className="text-base font-bold text-gray-900 tracking-tight whitespace-nowrap">
            Kasturi<span className="text-teal-600"> Bagh</span>
          </span>
        )}
      </div>

      {/* Divider */}
      <div className="mx-4 h-px bg-gray-100 mb-3" />

      {/* Main nav */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {/* Section label */}
        {expanded && (
          <p className="px-3 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-widest">Main</p>
        )}
        {NAV.map(item => (
          <NavLink key={item.key} item={item} expanded={expanded} onNavigate={onNavigate} />
        ))}

        {/* Section label */}
        {expanded && (
          <p className="px-3 pt-4 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-widest">System</p>
        )}
        {!expanded && <div className="pt-3" />}
        {BOTTOM_NAV.map(item => (
          <NavLink key={item.key} item={item} expanded={expanded} onNavigate={onNavigate} />
        ))}
      </nav>

      {/* User footer */}
      <div className="mx-3 mt-3 mb-4">
        <div className={`flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors ${expanded ? "" : "justify-center"}`}>
          <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            OP
          </div>
          {expanded && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-800 truncate">Owner</p>
              <p className="text-xs text-gray-400 truncate">owner@venue.com</p>
            </div>
          )}
          {expanded && (
            <button onClick={handleLogout} title="Logout"
              className="shrink-0 text-gray-400 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Layout
// ─────────────────────────────────────────────────────────────────────────────
export default function SidebarLayout() {
  const [desktopExpanded, setDesktopExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close mobile drawer on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  // Close drawer on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (mobileOpen && drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [mobileOpen]);

  const SIDEBAR_W = desktopExpanded ? "w-[260px]" : "w-[64px]";

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">

      {/* ── Desktop sidebar ── */}
      <aside className={`
        hidden lg:flex flex-col shrink-0 bg-white border-r border-gray-100
        transition-all duration-200 ease-in-out overflow-hidden ${SIDEBAR_W}
      `}>
        {/* Collapse toggle */}
        <button
          onClick={() => setDesktopExpanded(p => !p)}
          className="absolute left-0 top-[72px] z-10 hidden lg:flex
            items-center justify-center w-5 h-8 rounded-r-lg
            bg-white border border-l-0 border-gray-200 text-gray-400
            hover:text-teal-600 hover:border-teal-200 transition-colors"
          style={{ left: desktopExpanded ? "259px" : "63px" }}
          title={desktopExpanded ? "Collapse" : "Expand"}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className={`w-3 h-3 transition-transform duration-200 ${desktopExpanded ? "" : "rotate-180"}`}
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}
            strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>

        <SidebarBody expanded={desktopExpanded} onNavigate={() => {}} />
      </aside>

      {/* ── Mobile drawer overlay ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden" />
      )}

      {/* ── Mobile drawer ── */}
      <div ref={drawerRef} className={`
        fixed top-0 left-0 h-full w-[260px] z-50 bg-white shadow-2xl
        transition-transform duration-250 ease-in-out lg:hidden
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <SidebarBody expanded={true} onNavigate={() => setMobileOpen(false)} />
      </div>

      {/* ── Main content area ── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* Mobile / Tablet top bar */}
        <header className="lg:hidden flex items-center justify-between
          h-14 px-4 bg-white border-b border-gray-100 shrink-0 shadow-sm">
          <button onClick={() => setMobileOpen(true)}
            className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="6"  x2="21" y2="6"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>

          {/* Mobile logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-teal-600 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24"
                fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <span className="text-sm font-bold text-gray-900">
              Kasturi Bagh<span className="text-teal-600">Kasturi Bagh</span>
            </span>
          </div>

          {/* Mobile user avatar */}
          <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-white text-xs font-bold">
            OP
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
