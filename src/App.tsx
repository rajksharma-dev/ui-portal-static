// src/App.tsx
// Root router. Add  import "./styles/resort.css"  in src/main.tsx

import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar         from "./components/Navbar";
import Footer         from "./components/Footer";
import BookNowWidget  from "./components/BookNowWidget";   // ← ADD
import Home    from "./pages/Home";
import {
  Weddings,
  Accommodation,
  Meetings,
  Dining,
  Packages,
  Gallery,
  Contact,
} from "./pages/Pages";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"              element={<Home />}          />
        <Route path="/weddings"      element={<Weddings />}      />
        <Route path="/accommodation" element={<Accommodation />} />
        <Route path="/meetings"      element={<Meetings />}      />
        <Route path="/dining"        element={<Dining />}        />
        <Route path="/packages"      element={<Packages />}      />
        <Route path="/gallery"       element={<Gallery />}       />
        <Route path="/contact"       element={<Contact />}       />
        <Route path="*"              element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />

      {/* Sticky lead capture — visible on all pages except /contact (already has a form) */}
      <BookNowWidget
        venueName="Kasturi Bagh"
        venueId={1}
        accentColor="#B8963E"
      />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout />
    </BrowserRouter>
  );
}

// ── Integration checklist (same as JSX version) ───────────────────────────────
// VenueCards.tsx  → GET /api/venues
// RoomCards.tsx   → GET /api/rooms
// GalleryGrid.tsx → GET /api/gallery
// Packages        → GET /api/packages
// Dining          → GET /api/restaurants
// Meetings        → GET /api/meeting-spaces
// InquiryForm.tsx → POST /api/inquiries
// Footer.tsx      → POST /api/newsletter
// Contact.tsx     → GET /api/settings  (phone, email, address)
// ─────────────────────────────────────────────────────────────────────────────
