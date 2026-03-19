// Dashboard.tsx  —  Main landing page after login (replaces /users)
// Shows: KPI cards, today's bookings, venue occupancy, quick actions, recent activity
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosConfig";

// ── Types ────────────────────────────────────────────────────────────────────
interface DashboardStats {
  totalBookings: number;
  todayBookings: number;
  monthRevenue: number;
  activeVenues: number;
  pendingBookings: number;
  totalStaff: number;
}

interface RecentBooking {
  id: string;
  customerName: string;
  venueName: string;
  date: string;
  time: string;
  guests: number;
  status: "confirmed" | "pending" | "cancelled";
  amount: number;
}

// ── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({
  label, value, sub, icon, color, trend,
}: {
  label: string; value: string; sub: string;
  icon: React.ReactNode; color: string; trend?: { value: string; up: boolean };
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
        {trend && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
            trend.up ? "text-emerald-600 bg-emerald-50" : "text-red-500 bg-red-50"
          }`}>
            {trend.up ? "↑" : "↓"} {trend.value}
          </span>
        )}
      </div>
      <p className="mt-4 text-2xl font-bold text-gray-900 tracking-tight">{value}</p>
      <p className="text-sm font-medium text-gray-700 mt-0.5">{label}</p>
      <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
    </div>
  );
}

// ── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: RecentBooking["status"] }) {
  const map = {
    confirmed: "bg-emerald-50 text-emerald-700",
    pending:   "bg-amber-50  text-amber-700",
    cancelled: "bg-red-50    text-red-500",
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${map[status]}`}>
      {status}
    </span>
  );
}

// ── Quick action button ───────────────────────────────────────────────────────
function QuickAction({ label, icon, to, color }: { label: string; icon: React.ReactNode; to: string; color: string }) {
  return (
    <Link to={to}
      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 border-dashed ${color} hover:scale-105 active:scale-95 transition-all duration-150 group`}>
      <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:shadow-md transition-shadow">
        {icon}
      </div>
      <span className="text-xs font-semibold text-gray-700 text-center leading-tight">{label}</span>
    </Link>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalBookings: 0, todayBookings: 0, monthRevenue: 0,
    activeVenues: 0, pendingBookings: 0, totalStaff: 0,
  });
  const [bookings, setBookings] = useState<RecentBooking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [statsRes, bookingsRes] = await Promise.all([
          api.get("/v1/dashboard/stats"),
          api.get("/v1/dashboard/recent-bookings"),
        ]);
        setStats(statsRes.data);
        setBookings(bookingsRes.data);
      } catch {
        // Use sample data if API not yet wired
        setStats({ totalBookings: 142, todayBookings: 7, monthRevenue: 284500, activeVenues: 3, pendingBookings: 5, totalStaff: 12 });
        setBookings([
          { id: "B001", customerName: "Priya Sharma", venueName: "Grand Terrace", date: "Today", time: "6:00 PM", guests: 80,  status: "confirmed", amount: 45000 },
          { id: "B002", customerName: "Rohit Mehta",  venueName: "Sky Lounge",    date: "Today", time: "8:00 PM", guests: 30,  status: "pending",   amount: 18000 },
          { id: "B003", customerName: "Anita Patel",  venueName: "Garden Arena",  date: "Tomorrow", time: "11:00 AM", guests: 150, status: "confirmed", amount: 72000 },
          { id: "B004", customerName: "Suresh Kumar", venueName: "Grand Terrace", date: "Tomorrow", time: "7:00 PM", guests: 200, status: "confirmed", amount: 95000 },
          { id: "B005", customerName: "Meera Joshi",  venueName: "Sky Lounge",    date: "Mar 20",   time: "5:00 PM", guests: 25,  status: "cancelled", amount: 12000 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-0.5">{today}</p>
          </div>
          <Link to="/venue-services/bookings"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors shadow-sm shadow-teal-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            New Booking
          </Link>
        </div>

        {/* ── KPI Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard label="Today's Bookings" value={String(stats.todayBookings)}
            sub="Scheduled for today" color="bg-teal-50"
            trend={{ value: "12%", up: true }}
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>}
          />
          <StatCard label="Pending" value={String(stats.pendingBookings)}
            sub="Awaiting confirmation" color="bg-amber-50"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
          />
          <StatCard label="Month Revenue" value={`₹${(stats.monthRevenue/1000).toFixed(0)}K`}
            sub="This month" color="bg-emerald-50"
            trend={{ value: "8%", up: true }}
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>}
          />
          <StatCard label="Total Bookings" value={String(stats.totalBookings)}
            sub="All time" color="bg-blue-50"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
          />
          <StatCard label="Active Venues" value={String(stats.activeVenues)}
            sub="Across your business" color="bg-purple-50"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-purple-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>}
          />
          <StatCard label="Staff Members" value={String(stats.totalStaff)}
            sub="Active employees" color="bg-rose-50"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-rose-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
          />
        </div>

        {/* ── Main grid ── */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Recent bookings — 2/3 width */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">Recent Bookings</h2>
              <Link to="/venue-services/bookings" className="text-xs text-teal-600 hover:underline font-medium">
                View all →
              </Link>
            </div>
            {loading ? (
              <div className="px-6 py-12 text-center text-sm text-gray-400">Loading…</div>
            ) : (
              <div className="divide-y divide-gray-50">
                {bookings.map(b => (
                  <div key={b.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                    {/* Avatar */}
                    <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 text-xs font-bold shrink-0">
                      {b.customerName.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{b.customerName}</p>
                      <p className="text-xs text-gray-400 truncate">{b.venueName} · {b.date} {b.time} · {b.guests} guests</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold text-gray-800">₹{b.amount.toLocaleString("en-IN")}</p>
                      <StatusBadge status={b.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick actions + Venue occupancy — 1/3 width */}
          <div className="space-y-6">
            {/* Quick actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <QuickAction label="Add Venue" to="/venue-services/venues" color="border-teal-200 hover:border-teal-400"
                  icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>}
                />
                <QuickAction label="Add Staff" to="/venue-services/staff" color="border-blue-200 hover:border-blue-400"
                  icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>}
                />
                <QuickAction label="New Package" to="/venue-services/packages" color="border-purple-200 hover:border-purple-400"
                  icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-purple-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>}
                />
                <QuickAction label="New Booking" to="/venue-services/bookings" color="border-emerald-200 hover:border-emerald-400"
                  icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>}
                />
              </div>
            </div>

            {/* Venue occupancy */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h2 className="font-semibold text-gray-900 mb-4">Venue Occupancy Today</h2>
              <div className="space-y-3">
                {[
                  { name: "Main Hall", pct: 100, color: "bg-teal-500" },
                  { name: "Lawn",    pct: 60, color: "bg-blue-500" },
                  { name: "Abhaneri ( Heritage Wedding Destination) ",    pct: 0, color: "bg-blue-500" },
                  { name: "Garden Arena",  pct: 40, color: "bg-purple-500" },
                ].map(v => (
                  <div key={v.name}>
                    <div className="flex justify-between text-xs font-medium text-gray-600 mb-1">
                      <span>{v.name}</span>
                      <span>{v.pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${v.color} transition-all duration-700`}
                        style={{ width: `${v.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
