// src/api/mockApi.ts
// ─────────────────────────────────────────────────────────────────────────────
// DEMO MODE — all responses are static mock data.
//
// HOW TO SWITCH TO REAL API:
//   In every file that imports from this module, change:
//     import api from "../api/mockApi"
//   to:
//     import api from "../api/axiosConfig"
//
//   That's the ONLY change needed per file. Every method signature is
//   identical to a real axios instance so nothing else breaks.
// ─────────────────────────────────────────────────────────────────────────────

const MOCK_TOKEN = "demo.jwt.token.managesystems";

// Simulated network delay (ms) — feels realistic, remove in production
const delay = (ms = 400) => new Promise(res => setTimeout(res, ms));

// ── Static data store (mutated by POST/PUT/DELETE so UI feels real) ──────────
let _venues = [
  { id: 1, venueName: "Grand Terrace", venueType: "Indoor Hall",   capacity: "200", description: "Elegant banquet hall with chandeliers",    openTime: "09:00", closeTime: "23:00", status: "active" },
  { id: 2, venueName: "Sky Lounge",    venueType: "Rooftop",        capacity: "80",  description: "Rooftop lounge with panoramic city views",  openTime: "16:00", closeTime: "00:00", status: "active" },
  { id: 3, venueName: "Garden Arena",  venueType: "Outdoor Ground", capacity: "400", description: "Sprawling outdoor event ground",             openTime: "08:00", closeTime: "22:00", status: "active" },
];

let _staff = [
  { id: 1, name: "Ramesh Patil",   role: "Manager",           email: "ramesh@venue.com",  phone: "+91 98000 11111", assignedVenue: "Grand Terrace", status: "active"   },
  { id: 2, name: "Sunita Nair",    role: "Event Coordinator", email: "sunita@venue.com",  phone: "+91 98000 22222", assignedVenue: "Sky Lounge",    status: "active"   },
  { id: 3, name: "Ajay Singh",     role: "Security",          email: "ajay@venue.com",    phone: "+91 98000 33333", assignedVenue: "All Venues",    status: "active"   },
  { id: 4, name: "Kavita Sharma",  role: "Receptionist",      email: "kavita@venue.com",  phone: "+91 98000 44444", assignedVenue: "Grand Terrace", status: "inactive" },
];

let _packages = [
  { id: 1, name: "Silver Wedding",    venueId: "Grand Terrace", price: "45000", duration: "6 hrs", includes: "Décor, Catering (veg), AV",        maxGuests: "150", isOffer: false, discount: "",   status: "active" },
  { id: 2, name: "Gold Wedding",      venueId: "Grand Terrace", price: "85000", duration: "8 hrs", includes: "Premium décor, Full catering, DJ",  maxGuests: "300", isOffer: false, discount: "",   status: "active" },
  { id: 3, name: "Sundowner Special", venueId: "Sky Lounge",    price: "25000", duration: "4 hrs", includes: "Cocktails, Finger food, Lighting",  maxGuests: "60",  isOffer: true,  discount: "15", status: "active" },
  { id: 4, name: "Corporate Day",     venueId: "Garden Arena",  price: "35000", duration: "8 hrs", includes: "AV setup, Lunch, Team activities",  maxGuests: "120", isOffer: false, discount: "",   status: "active" },
];

const _bookings = [
  { id: "B-2026-001", customerName: "Priya Sharma",  venueName: "Grand Terrace", date: "Today",    time: "6:00 PM",  guests: 80,  status: "confirmed", amount: 45000, package: "Gold Wedding"   },
  { id: "B-2026-002", customerName: "Rohit Mehta",   venueName: "Sky Lounge",    date: "Today",    time: "8:00 PM",  guests: 30,  status: "pending",   amount: 18000, package: null             },
  { id: "B-2026-003", customerName: "Anita Patel",   venueName: "Garden Arena",  date: "Tomorrow", time: "11:00 AM", guests: 150, status: "confirmed", amount: 72000, package: "Silver Wedding" },
  { id: "B-2026-004", customerName: "Suresh Kumar",  venueName: "Grand Terrace", date: "Mar 22",   time: "7:00 PM",  guests: 200, status: "confirmed", amount: 95000, package: "Platinum"       },
  { id: "B-2026-005", customerName: "Meera Joshi",   venueName: "Sky Lounge",    date: "Mar 25",   time: "5:00 PM",  guests: 25,  status: "cancelled", amount: 12000, package: null             },
];

const _dashboardStats = {
  totalBookings:   142,
  todayBookings:   7,
  monthRevenue:    284500,
  activeVenues:    3,
  pendingBookings: 5,
  totalStaff:      12,
};

// ── Demo user session ─────────────────────────────────────────────────────────
const DEMO_USER = {
  email: "owner@managesystems.in",
  name:  "Demo Owner",
  role:  "OWNER",
  organizationId: 1,   // non-zero → skip SetupWizard, go to Dashboard
  token: MOCK_TOKEN,
};

// Registered-but-unverified state for OTP demo flow
let _pendingVerification: { email: string; code: string } | null = null;

// ── Auto-increment ID helper ──────────────────────────────────────────────────
let _nextId = 100;
const nextId = () => ++_nextId;

// ─────────────────────────────────────────────────────────────────────────────
// Mock API object — same interface as axios instance
// ─────────────────────────────────────────────────────────────────────────────
const mockApi = {

  // ── POST ──────────────────────────────────────────────────────────────────
  post: async (url: string, body?: any) => {
    await delay();

    // ── Auth: Login ──────────────────────────────────────────────────────────
    if (url === "/v1/auth/login") {
      // Demo credentials: any email + password "demo1234"
      if (body?.password !== "demo1234") {
        throw { response: { status: 401, data: { message: "Invalid credentials." } } };
      }
      return { data: { ...DEMO_USER, email: body.email } };
    }

    // ── Auth: Register ───────────────────────────────────────────────────────
    if (url === "/v1/auth/register") {
      const code = "482910"; // fixed demo OTP
      _pendingVerification = { email: body.email, code };
      console.info(`[DEMO] OTP for ${body.email} → ${code}`);
      return { data: { message: "Registration successful. Check email for OTP." } };
    }

    // ── Auth: Verify email ───────────────────────────────────────────────────
    if (url === "/v1/auth/verify-email") {
      if (!_pendingVerification || body.email !== _pendingVerification.email) {
        throw { response: { status: 400, data: { message: "Invalid or expired code." } } };
      }
      if (body.code !== _pendingVerification.code) {
        throw { response: { status: 400, data: { message: "Invalid or expired code." } } };
      }
      _pendingVerification = null;
      return { data: { message: "verified" } };
    }

    // ── Auth: Resend code ────────────────────────────────────────────────────
    if (url === "/v1/auth/resend-code") {
      _pendingVerification = { email: body.email, code: "482910" };
      return { data: { message: "code sent" } };
    }

    // ── Org setup ────────────────────────────────────────────────────────────
    if (url === "/v1/org/setup") {
      return {
        data: {
          orgId:        1,
          venueId:      1,
          businessName: body.business?.businessName,
          message:      "Organization and venue created successfully.",
        },
      };
    }

    // ── Venues: Create ───────────────────────────────────────────────────────
    if (url === "/v1/venues") {
      const newVenue = { ...body, id: nextId() };
      _venues.push(newVenue);
      return { data: newVenue };
    }

    // ── Staff: Create ─────────────────────────────────────────────────────────
    if (url === "/v1/staff") {
      const newStaff = { ...body, id: nextId() };
      _staff.push(newStaff);
      return { data: newStaff };
    }

    // ── Packages: Create ─────────────────────────────────────────────────────
    if (url === "/v1/packages") {
      const newPkg = { ...body, id: nextId() };
      _packages.push(newPkg);
      return { data: newPkg };
    }

    throw new Error(`[mockApi] Unhandled POST ${url}`);
  },

  // ── GET ───────────────────────────────────────────────────────────────────
  get: async (url: string) => {
    await delay(300);

    if (url === "/v1/dashboard/stats")           return { data: _dashboardStats };
    if (url === "/v1/dashboard/recent-bookings") return { data: _bookings };
    if (url === "/v1/venues")                    return { data: _venues };
    if (url === "/v1/staff")                     return { data: _staff };
    if (url === "/v1/packages")                  return { data: _packages };

    throw new Error(`[mockApi] Unhandled GET ${url}`);
  },

  // ── PUT ───────────────────────────────────────────────────────────────────
  put: async (url: string, body?: any) => {
    await delay();

    if (url.startsWith("/v1/venues/")) {
      const id = Number(url.split("/").pop());
      _venues = _venues.map(v => v.id === id ? { ...body, id } : v);
      return { data: { ...body, id } };
    }
    if (url.startsWith("/v1/staff/")) {
      const id = Number(url.split("/").pop());
      _staff = _staff.map(s => s.id === id ? { ...body, id } : s);
      return { data: { ...body, id } };
    }
    if (url.startsWith("/v1/packages/")) {
      const id = Number(url.split("/").pop());
      _packages = _packages.map(p => p.id === id ? { ...body, id } : p);
      return { data: { ...body, id } };
    }

    throw new Error(`[mockApi] Unhandled PUT ${url}`);
  },

  // ── DELETE ────────────────────────────────────────────────────────────────
  delete: async (url: string) => {
    await delay(300);

    if (url.startsWith("/v1/venues/")) {
      const id = Number(url.split("/").pop());
      _venues = _venues.filter(v => v.id !== id);
      return { data: { deleted: true } };
    }
    if (url.startsWith("/v1/staff/")) {
      const id = Number(url.split("/").pop());
      _staff = _staff.filter(s => s.id !== id);
      return { data: { deleted: true } };
    }
    if (url.startsWith("/v1/packages/")) {
      const id = Number(url.split("/").pop());
      _packages = _packages.filter(p => p.id !== id);
      return { data: { deleted: true } };
    }

    throw new Error(`[mockApi] Unhandled DELETE ${url}`);
  },
};

export default mockApi;

// ─────────────────────────────────────────────────────────────────────────────
// DEMO LOGIN CREDENTIALS (show on login page or in README)
// ─────────────────────────────────────────────────────────────────────────────
// Email   : any valid email format
// Password: demo1234
// OTP     : 482910  (shown in browser console on register)
// ─────────────────────────────────────────────────────────────────────────────
