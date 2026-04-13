// src/components/BookNowWidget.tsx
// Sticky "Book Now" button (bottom-right) + slide-up minimal lead form.
//
// INTEGRATION:
//   Replace the TODO in handleSubmit with your existing booking API call:
//   await api.post("/v1/bookings", payload)  ← your VenueOps360 endpoint
//
// CONVERSION PRINCIPLE:
//   4 fields max → highest completion rate. Phone alone closes 80% of leads.
//   Name + Phone + EventType + Date = everything your team needs to call back.

import { useState, useEffect, useRef } from "react";
import api from "../api/axiosConfig";

// ── Types ─────────────────────────────────────────────────────────────────────
type EventType = "Wedding" | "Reception" | "Mehendi / Sangeet" | "Corporate" | "Birthday" | "Other";

interface LeadForm {
  name:      string;
  phone:     string;
  eventType: EventType | "";
  date:      string;
}

interface LeadErrors {
  name?:  string;
  phone?: string;
  eventType?: string;
}

const EVENT_TYPES: EventType[] = [
  "Wedding", "Reception", "Mehendi / Sangeet", "Corporate", "Birthday", "Other",
];

// ── Main Widget ───────────────────────────────────────────────────────────────
interface BookNowWidgetProps {
  venueName?:  string;   // shown in form header
  venueId?:    number;   // passed to booking API
  accentColor?: string;  // e.g. "#B8963E" for resort, "#4f46e5" for VenueOps360
}

export default function BookNowWidget({
  venueName   = "Kasturi Bagh",
  //venueId     = 1,  //will check later to update with same common value a tracking id is little hard
  accentColor = "#B8963E",
}: BookNowWidgetProps) {
  const [open,    setOpen]    = useState(false);
  const [form,    setForm]    = useState<LeadForm>({ name: "", phone: "", eventType: "", date: "" });
  const [errors,  setErrors]  = useState<LeadErrors>({});
  const [loading, setLoading] = useState(false);
  const [done,    setDone]    = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (open && panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Prevent body scroll when form is open on mobile
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const f = <K extends keyof LeadForm>(k: K, v: LeadForm[K]) => {
    setForm(p => ({ ...p, [k]: v }));
    setErrors(p => ({ ...p, [k]: undefined }));
  };

  const validate = (): boolean => {
    const e: LeadErrors = {};
    if (!form.name.trim())
      e.name = "Your name helps us personalise the call.";
    if (!/^\+?[0-9\s\-()]{8,15}$/.test(form.phone))
      e.phone = "Enter a valid mobile number.";
    if (!form.eventType)
      e.eventType = "Select an event type.";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      // ── TODO: Replace with your real API call ───────────────────────────────
      // import api from "../api/axiosConfig";
       await api.post("/v1/leads", {
         customerName:  form.name,
         customerPhone: form.phone,
         //venueId:       venueId,
         orgId:       10,
         bookingDate:   form.date || null,
         eventType:     form.eventType,     // add this field to your backend if needed
         bookingSource: "Website – Book Now",
         //status:        "INQUIRY",
       });
      // ────────────────────────────────────────────────────────────────────────

      //await new Promise(r => setTimeout(r, 1200)); // remove when wired to real API
      setDone(true);
    } catch {
      setErrors({ phone: "Submission failed. Please call us directly." });
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setForm({ name: "", phone: "", eventType: "", date: "" });
    setErrors({});
    setDone(false);
    setOpen(false);
  };

  const inputCls = (err?: string) =>
    `w-full px-4 py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-400
     bg-white focus:outline-none transition-colors duration-150
     ${err ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-[var(--accent)]"}`;

  return (
    <>
      {/* ── Sticky button ─────────────────────────────────────────────────── */}
      <button
        onClick={() => setOpen(true)}
        style={{ backgroundColor: accentColor } as React.CSSProperties}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5
          px-5 py-3.5 rounded-full shadow-2xl text-white text-sm font-semibold
          tracking-wide transition-all duration-300
          hover:scale-105 active:scale-95 hover:brightness-110
          focus:outline-none focus:ring-4 focus:ring-white/30"
        aria-label="Book Now">
        {/* Calendar icon */}
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8"  y1="2" x2="8"  y2="6"/>
          <line x1="3"  y1="10" x2="21" y2="10"/>
        </svg>
        Book Now
        {/* Pulse ring — attention grab */}
        <span className="absolute inset-0 rounded-full animate-ping opacity-20"
          style={{ backgroundColor: accentColor }} />
      </button>

      {/* ── Backdrop ──────────────────────────────────────────────────────── */}
      <div className={`fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-300
        ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`} />

      {/* ── Slide-up panel ────────────────────────────────────────────────── */}
      <div
        ref={panelRef}
        style={{ "--accent": accentColor } as React.CSSProperties}
        className={`fixed z-[60] bg-white shadow-2xl transition-transform duration-400 ease-out
          /* Mobile: full-width bottom sheet */
          bottom-0 left-0 right-0 rounded-t-3xl
          /* Desktop: right-side floating card */
          sm:bottom-6 sm:right-6 sm:left-auto sm:w-[380px] sm:rounded-2xl
          ${open ? "translate-y-0" : "translate-y-[110%] sm:translate-y-[110%]"}`}>

        {/* Drag handle (mobile only) */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-10 h-1 rounded-full bg-gray-200" />
        </div>

        {/* Header */}
        <div className="px-6 pt-4 pb-0 flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 tracking-tight">
              Book at {venueName}
            </h3>
            {/* Trust signal — sets expectation, reduces hesitation */}
            <p className="text-xs text-gray-400 mt-0.5">
              We'll call you back within 2 hours ✦ No spam
            </p>
          </div>
          <button onClick={reset}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100
              transition-colors shrink-0 -mt-0.5" aria-label="Close">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}
              strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Thin accent line below header */}
        <div className="mx-6 mt-3 h-px"
          style={{ background: `linear-gradient(to right, ${accentColor}60, transparent)` }} />

        {/* ── Success state ───────────────────────────────────────────────── */}
        {done ? (
          <div className="px-6 py-10 text-center space-y-3">
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto"
              style={{ backgroundColor: `${accentColor}18` }}>
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke={accentColor}
                strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <h4 className="font-bold text-gray-900 text-lg">Inquiry Received!</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              Thank you, <strong>{form.name.split(" ")[0]}</strong>. Our team will call
              <strong> {form.phone}</strong> shortly to confirm your booking.
            </p>
            <button onClick={reset}
              className="mt-4 text-xs font-medium text-gray-400 hover:text-gray-600 underline">
              Close
            </button>
          </div>
        ) : (
          /* ── Form ─────────────────────────────────────────────────────── */
          <div className="px-6 pt-4 pb-6 space-y-3.5">

            {/* Name */}
            <div>
              <input
                value={form.name}
                onChange={e => f("name", e.target.value)}
                placeholder="Your Name"
                autoComplete="name"
                className={inputCls(errors.name)}
              />
              {errors.name && (
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                  <svg className="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                  {errors.name}
                </p>
              )}
            </div>

            {/* Phone — most important field */}
            <div>
              <div className="relative">
                {/* Country code prefix */}
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-gray-500 font-medium select-none">
                  +91
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={form.phone}
                  onChange={e => f("phone", e.target.value.replace(/[^\d\s\-+()]/g, ""))}
                  placeholder="Mobile Number *"
                  autoComplete="tel"
                  className={`${inputCls(errors.phone)} pl-12`}
                />
              </div>
              {errors.phone && (
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                  <svg className="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Event type + Date — side by side on wider screens */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <select
                  value={form.eventType}
                  onChange={e => f("eventType", e.target.value as EventType)}
                  className={`${inputCls(errors.eventType)} appearance-none`}
                  style={{ color: form.eventType ? undefined : "#9ca3af" }}>
                  <option value="" disabled>Event Type *</option>
                  {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.eventType && (
                  <p className="text-xs text-red-500 mt-1">{errors.eventType}</p>
                )}
              </div>
              <div>
                <input
                  type="date"
                  value={form.date}
                  onChange={e => f("date", e.target.value)}
                  min={new Date().toISOString().slice(0, 10)}
                  className={inputCls()}
                  title="Preferred date (optional)"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{ backgroundColor: accentColor, outlineColor: accentColor } as React.CSSProperties}
              className="w-full py-3.5 rounded-xl text-white text-sm font-semibold
                tracking-wide transition-all duration-200
                hover:brightness-110 active:scale-[0.98]
                disabled:opacity-60 disabled:cursor-not-allowed
                focus:outline-none focus:ring-4 focus:ring-offset-1">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/>
                    <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8H4z"/>
                  </svg>
                  Sending…
                </span>
              ) : "Request Callback"}
            </button>

            {/* Micro-copy — addresses privacy anxiety */}
            <p className="text-[11px] text-center text-gray-400 leading-relaxed">
              By submitting you agree to be contacted about your enquiry.
              <br />Your details are never shared with third parties.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
