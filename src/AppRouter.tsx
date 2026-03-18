// AppRouter.tsx  —  Uses SidebarLayout for all authenticated routes
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthForm      from "./pages/AuthForm";
import SetupWizard   from "./pages/SetupWizard";
import SidebarLayout from "./layouts/SidebarLayout";
import Dashboard     from "./pages/Dashboard";
import VenueServices from "./pages/VenueServices";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Public — no sidebar ── */}
        <Route path="/"      element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<AuthForm />} />
        <Route path="/setup" element={<SetupWizard />} />

        {/* ── Authenticated — SidebarLayout wraps everything ── */}
        <Route element={<SidebarLayout />}>
          <Route path="/dashboard"              element={<Dashboard />} />
          <Route path="/users"                  element={<Navigate to="/dashboard" replace />} />
          <Route path="/venue-services"         element={<Navigate to="/venue-services/venues" replace />} />
          <Route path="/venue-services/:tab"    element={<VenueServices />} />
          <Route path="/customers"              element={<ComingSoon title="Customers" />} />
          <Route path="/reports"                element={<ComingSoon title="Reports" />} />
          <Route path="/settings"               element={<ComingSoon title="Settings" />} />
          <Route path="*"                       element={<Navigate to="/dashboard" replace />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

// Placeholder for soon-to-build pages
function ComingSoon({ title }: { title: string }) {
  return (
    <div className="px-6 py-16 max-w-lg mx-auto text-center space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-teal-400" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
        </svg>
      </div>
      <h1 className="text-xl font-bold text-gray-900">{title}</h1>
      <p className="text-sm text-gray-400">This section is coming soon. Check back after your next release.</p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MIGRATION NOTE
// ─────────────────────────────────────────────────────────────────────────────
// TopNavBar.tsx is no longer needed as the primary shell.
// SidebarLayout replaces it entirely for authenticated routes.
//
// If you still want a top bar (e.g. for notifications / search) you can
// add a slim <header> inside SidebarLayout above <main>, but the sidebar
// handles all primary navigation.
//
// In AuthForm.tsx, update the post-login navigate:
//   const orgId = response.data.organizationId;
//   navigate((!orgId || orgId === 0) ? "/setup" : "/dashboard");
// ─────────────────────────────────────────────────────────────────────────────
