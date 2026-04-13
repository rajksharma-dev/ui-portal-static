// src/components/InquiryForm.tsx
// DYNAMIC INTEGRATION: onSubmit → POST /api/inquiries
import { useState } from "react";

// ── Static config ─────────────────────────────────────────────────────────────
const EVENT_TYPES: string[] = [
  "Destination Wedding","Wedding Reception","Engagement Ceremony",
  "Mehendi / Sangeet","Pre-wedding Shoot","Corporate Conference",
  "Product Launch","Team Retreat / Off-site","Birthday / Anniversary","Other",
];
const VENUE_OPTIONS: string[] = [ // TODO: GET /api/venues
  "The Grand Pavilion","Garden of Serenity","The Lakeside Terrace",
  "Royal Durbar Hall","Orchid Conference Centre","Mehndi Lawn",
  "Not sure yet — need guidance",
];
const GUEST_RANGES:  string[] = ["Under 50","50 – 150","150 – 300","300 – 600","600 – 1,000","1,000+"];
const BUDGET_RANGES: string[] = ["₹5L – ₹10L","₹10L – ₹25L","₹25L – ₹50L","₹50L – ₹1Cr","Above ₹1Cr","Prefer not to say"];

// ── Types ─────────────────────────────────────────────────────────────────────
interface FormState {
  eventType:     string;
  eventDate:     string;
  flexibleDates: boolean;
  guestCount:    string;
  venue:         string;
  firstName:     string;
  lastName:      string;
  email:         string;
  phone:         string;
  city:          string;
  budget:        string;
  accommodation: boolean;
  catering:      boolean;
  decor:         boolean;
  photography:   boolean;
  message:       string;
  howHeard:      string;
}
type FormErrors = Partial<Record<keyof FormState | "submit", string>>;

// ── Field wrapper ─────────────────────────────────────────────────────────────
interface FieldProps {
  label:     string;
  required?: boolean;
  error?:    string;
  children:  React.ReactNode;
}
function Field({ label, required, error, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#6B6560] font-medium">
        {label}{required && <span className="text-[#B8963E] ml-1">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ── Step dots ─────────────────────────────────────────────────────────────────
interface StepDotProps { n: number; current: number; label: string; }
function StepDot({ n, current, label }: StepDotProps) {
  const done   = current > n;
  const active = current === n;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium
        transition-all duration-300 border
        ${done   ? "bg-[#B8963E] border-[#B8963E] text-white"
                 : active ? "border-[#B8963E] text-[#B8963E] bg-white"
                 : "border-[#D4C4B0] text-[#B0A89F] bg-white"}`}>
        {done ? "✓" : n}
      </div>
      <span className={`text-[9px] tracking-widest uppercase hidden sm:block
        ${active ? "text-[#B8963E]" : "text-[#B0A89F]"}`}>{label}</span>
    </div>
  );
}

const inputCls = "w-full px-4 py-3 border border-[#D4C4B0] bg-white text-sm text-[#1A1714] " +
  "placeholder-[#B0A89F] focus:outline-none focus:border-[#B8963E] transition-colors";
const selectCls = inputCls + " appearance-none";

// ── Main component ─────────────────────────────────────────────────────────────
interface InquiryFormProps {
  compact?: boolean;
  title?:   string;
}

export default function InquiryForm({
  compact = false,
  title   = "Start Planning Your Event",
}: InquiryFormProps) {
  const [step,    setStep]    = useState(1);
  const [loading, setLoading] = useState(false);
  const [done,    setDone]    = useState(false);
  const [errors,  setErrors]  = useState<FormErrors>({});

  const [form, setForm] = useState<FormState>({
    eventType:"", eventDate:"", flexibleDates:false, guestCount:"", venue:"",
    firstName:"", lastName:"", email:"", phone:"", city:"",
    budget:"", accommodation:false, catering:false, decor:false, photography:false,
    message:"", howHeard:"",
  });

  const f = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm(p => ({ ...p, [k]: v }));

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (step === 1) {
      if (!form.eventType)  e.eventType  = "Please select an event type.";
      if (!form.guestCount) e.guestCount = "Please select approximate guest count.";
    }
    if (step === 2) {
      if (!form.firstName.trim())      e.firstName = "Required.";
      if (!form.email.includes("@"))   e.email     = "Enter a valid email address.";
      if (!form.phone.trim())          e.phone     = "Required.";
    }
    setErrors(e);
    return !Object.keys(e).length;
  };

  const next = () => { if (validate()) setStep(p => p + 1); };
  const back = () => setStep(p => p - 1);

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      // TODO: await api.post("/api/inquiries", form);
      await new Promise(r => setTimeout(r, 1500));
      setDone(true);
    } catch {
      setErrors({ submit: "Submission failed. Please try again or call us directly." });
    } finally {
      setLoading(false);
    }
  };

  if (done) return (
    <div className={`${compact ? "" : "max-w-xl mx-auto"} text-center py-16 px-6`}>
      <div className="w-16 h-16 rounded-full bg-[#B8963E]/10 flex items-center justify-center mx-auto mb-5">
        <svg className="w-8 h-8 text-[#B8963E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      </div>
      <h3 style={{ fontFamily: "var(--font-display)" }} className="text-3xl font-light text-[#1A1714] mb-3">
        Inquiry Received
      </h3>
      <p className="text-[#6B6560] leading-relaxed font-light">
        Thank you, {form.firstName}. Our events team will reach out within 24 hours.
      </p>
      <div className="mt-6 w-12 h-px bg-[#B8963E] mx-auto" />
    </div>
  );

  return (
    <div className={compact ? "" : "max-w-2xl mx-auto"}>
      {!compact && (
        <div className="text-center mb-10">
          <div className="gold-rule mb-5 max-w-[180px] mx-auto" />
          <h2 style={{ fontFamily: "var(--font-display)" }} className="text-4xl font-light text-[#1A1714]">
            {title}
          </h2>
        </div>
      )}
      {!compact && (
        <div className="flex items-center gap-2 mb-10 justify-center">
          <StepDot n={1} current={step} label="Event" />
          <div className={`flex-1 max-w-[60px] h-px transition-colors ${step > 1 ? "bg-[#B8963E]" : "bg-[#D4C4B0]"}`} />
          <StepDot n={2} current={step} label="Contact" />
          <div className={`flex-1 max-w-[60px] h-px transition-colors ${step > 2 ? "bg-[#B8963E]" : "bg-[#D4C4B0]"}`} />
          <StepDot n={3} current={step} label="Details" />
        </div>
      )}

      <div className="space-y-5">
        {/* Step 1 */}
        {step === 1 && (<>
          <Field label="Event Type" required error={errors.eventType}>
            <select value={form.eventType} onChange={e => f("eventType", e.target.value)} className={selectCls}>
              <option value="">Select event type…</option>
              {EVENT_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <div className={`grid gap-4 ${compact ? "grid-cols-1" : "grid-cols-2"}`}>
            <Field label="Preferred Date">
              <input type="date" value={form.eventDate} onChange={e => f("eventDate", e.target.value)}
                className={inputCls} min={new Date().toISOString().slice(0, 10)} />
            </Field>
            <Field label="Guest Count" required error={errors.guestCount}>
              <select value={form.guestCount} onChange={e => f("guestCount", e.target.value)} className={selectCls}>
                <option value="">Approximate guests…</option>
                {GUEST_RANGES.map(g => <option key={g}>{g}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Preferred Venue">
            <select value={form.venue} onChange={e => f("venue", e.target.value)} className={selectCls}>
              <option value="">Select a venue (optional)…</option>
              {VENUE_OPTIONS.map(v => <option key={v}>{v}</option>)}
            </select>
          </Field>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.flexibleDates}
              onChange={e => f("flexibleDates", e.target.checked)} className="accent-[#B8963E] w-4 h-4" />
            <span className="text-sm text-[#6B6560] font-light">My dates are flexible (±2 weeks)</span>
          </label>
        </>)}

        {/* Step 2 */}
        {step === 2 && (<>
          <div className="grid grid-cols-2 gap-4">
            <Field label="First Name" required error={errors.firstName}>
              <input value={form.firstName} onChange={e => f("firstName", e.target.value)}
                placeholder="Priya" className={inputCls} />
            </Field>
            <Field label="Last Name">
              <input value={form.lastName} onChange={e => f("lastName", e.target.value)}
                placeholder="Sharma" className={inputCls} />
            </Field>
          </div>
          <Field label="Email Address" required error={errors.email}>
            <input type="email" value={form.email} onChange={e => f("email", e.target.value)}
              placeholder="priya@example.com" className={inputCls} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Phone / WhatsApp" required error={errors.phone}>
              <input type="tel" value={form.phone} onChange={e => f("phone", e.target.value)}
                placeholder="+91 98765 43210" className={inputCls} />
            </Field>
            <Field label="City / Country">
              <input value={form.city} onChange={e => f("city", e.target.value)}
                placeholder="Mumbai, India" className={inputCls} />
            </Field>
          </div>
        </>)}

        {/* Step 3 */}
        {step === 3 && (<>
          <Field label="Approximate Budget">
            <select value={form.budget} onChange={e => f("budget", e.target.value)} className={selectCls}>
              <option value="">Select range…</option>
              {BUDGET_RANGES.map(b => <option key={b}>{b}</option>)}
            </select>
          </Field>
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#6B6560] font-medium mb-3">
              Services Required <span className="text-[#B0A89F]">(select all that apply)</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              {([
                ["accommodation", "Accommodation"      ],
                ["catering",      "Catering & Bar"     ],
                ["decor",         "Décor & Florals"    ],
                ["photography",   "Photography / Video"],
              ] as [keyof FormState, string][]).map(([key, label]) => (
                <label key={key} className="flex items-center gap-2.5 cursor-pointer py-2">
                  <input type="checkbox" checked={form[key] as boolean}
                    onChange={e => f(key, e.target.checked as FormState[typeof key])}
                    className="accent-[#B8963E] w-4 h-4" />
                  <span className="text-sm text-[#6B6560] font-light">{label}</span>
                </label>
              ))}
            </div>
          </div>
          <Field label="Message / Special Requirements">
            <textarea rows={4} value={form.message} onChange={e => f("message", e.target.value)}
              placeholder="Tell us about your vision…" className={`${inputCls} resize-none`} />
          </Field>
          <Field label="How did you hear about us?">
            <select value={form.howHeard} onChange={e => f("howHeard", e.target.value)} className={selectCls}>
              <option value="">Select…</option>
              {["Instagram","Google Search","Wedding Website","Referral","Wedding Planner","Other"].map(h => (
                <option key={h}>{h}</option>
              ))}
            </select>
          </Field>
          {errors.submit && (
            <p className="text-sm text-red-500 px-4 py-3 bg-red-50 border border-red-200">{errors.submit}</p>
          )}
        </>)}

        <div className={`flex ${step > 1 ? "justify-between" : "justify-end"} pt-2`}>
          {step > 1 && (
            <button onClick={back}
              className="text-xs tracking-[0.2em] uppercase text-[#6B6560] hover:text-[#1A1714]
                border border-[#D4C4B0] px-6 py-3 transition-colors">
              ← Back
            </button>
          )}
          {step < 3 ? (
            <button onClick={next}
              className="text-xs tracking-[0.2em] uppercase bg-[#1A1714] hover:bg-[#B8963E]
                text-white px-8 py-3 transition-all duration-300 font-medium">
              Continue →
            </button>
          ) : (
            <button onClick={submit} disabled={loading}
              className="text-xs tracking-[0.2em] uppercase bg-[#B8963E] hover:bg-[#D4AF68]
                disabled:opacity-60 text-white px-8 py-3 transition-all duration-300 font-medium">
              {loading ? "Sending…" : "Submit Inquiry"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
