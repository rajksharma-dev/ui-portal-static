// src/pages/AuthForm.tsx
// DEMO MODE — import from mockApi. To use real API swap import to axiosConfig.
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../api/mockApi"; // 🔁 swap to "../api/axiosConfig" for production

type Tab  = "signin" | "create";

interface FormState {
  email: string; password: string; showPassword: boolean;
  name: string; confirmPassword: string; showConfirmPassword: boolean; phone: string;
}
type FormErrors = { email?:string; password?:string; name?:string; confirmPassword?:string; phone?:string };

export default function AuthForm() {
  const [activeTab, setActiveTab] = useState<Tab>("signin");
  const [form, setForm] = useState<FormState>({
    email:"", password:"", showPassword:false,
    name:"", confirmPassword:"", showConfirmPassword:false, phone:"",
  });
  const [errors,   setErrors]   = useState<FormErrors>({});
  const [loading,  setLoading]  = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [otp,      setOtp]      = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const navigate = useNavigate();
  const auth     = useContext(AuthContext);

  const hc = (field: keyof FormState, value: string) => {
    setForm(p => ({ ...p, [field]: value }));
    setErrors(p => ({ ...p, [field]: undefined }));
  };

  const validate = () => {
    const e: FormErrors = {};
    if (!form.email.includes("@")) e.email = "Enter a valid email address.";
    if (form.password.length < 6)  e.password = "Password must be at least 6 characters.";
    if (activeTab === "create") {
      if (!form.name.trim()) e.name = "Name is required.";
      if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match.";
      if (form.phone && !/^\+?[0-9\s\-()]{7,15}$/.test(form.phone)) e.phone = "Enter a valid phone number.";
    }
    setErrors(e);
    return !Object.keys(e).length;
  };

  const startCooldown = () => {
    setResendCooldown(60);
    const t = setInterval(() => setResendCooldown(p => { if (p <= 1) { clearInterval(t); return 0; } return p - 1; }), 1000);
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      if (activeTab === "signin") {
        const res = await api.post("/v1/auth/login", { email: form.email, password: form.password });
        auth?.login(res.data);
        // ── First-login check: orgId 0 → SetupWizard, else Dashboard ──
        navigate((!res.data.organizationId || res.data.organizationId === 0) ? "/setup" : "/dashboard");
      } else {
        await api.post("/v1/auth/register", { name: form.name, email: form.email, password: form.password, ...(form.phone ? { phone: form.phone } : {}) });
        setVerifying(true);
        startCooldown();
      }
    } catch (err: any) {
      const status  = err?.response?.status;
      const message = err?.response?.data?.message;
      if (status === 403 && message?.includes("not verified")) { setVerifying(true); startCooldown(); }
      else alert(activeTab === "signin" ? "Invalid credentials." : "Registration failed. Please try again.");
    } finally { setLoading(false); }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) { setOtpError("Enter the 6-digit code sent to your email."); return; }
    setOtpLoading(true); setOtpError("");
    try {
      await api.post("/v1/auth/verify-email", { email: form.email, code: otp });
      setVerifying(false); setOtp("");
      setActiveTab("signin");
      setForm(p => ({ ...p, password:"", confirmPassword:"", name:"", phone:"" }));
      alert("Email verified! Please sign in.");
    } catch { setOtpError("Invalid or expired code. Please try again."); }
    finally { setOtpLoading(false); }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setOtpError(""); setOtp("");
    try { await api.post("/v1/auth/resend-code", { email: form.email }); setOtpError("New code sent!"); startCooldown(); }
    catch { setOtpError("Failed to resend. Try again."); }
  };

  const inp = (err?: string) =>
    `w-full px-4 py-3 rounded-lg border text-sm text-gray-800 placeholder-gray-400
     focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-150
     ${err ? "border-red-400" : "border-gray-200"}`;
  const inpActive = `w-full px-4 py-3 rounded-lg border border-indigo-500 text-sm text-gray-800 placeholder-gray-400
     focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-150`;

  const EyeIcon = ({ open }: { open: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      {open ? (<><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>)
             : (<><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>)}
    </svg>
  );

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-slate-50 px-4">

        {/* Brand */}
        <div className="flex items-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block text-lg font-bold text-gray-900 tracking-tight">Manage<span className="text-indigo-600">Systems</span></span>
            <span className="block text-[10px] text-gray-400 font-medium tracking-widest uppercase">Venue Platform : Revenue optimization system for under-utilized venues</span>
          </div>
        </div>

        {/* Demo hint */}
        <div className="w-full max-w-md mb-4 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p className="text-xs text-amber-700 leading-relaxed">
            <span className="font-semibold">Demo mode</span> — use any email and password <code className="bg-amber-100 px-1 rounded font-mono">demo1234</code>
          </p>
        </div>

        {/* Card */}
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">

          {/* Tabs */}
          <div className="flex border-b border-gray-100">
            {(["signin","create"] as Tab[]).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={["flex-1 py-5 text-sm font-semibold tracking-wide transition-colors duration-200 focus:outline-none",
                  activeTab === tab ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-400 hover:text-gray-600",
                ].join(" ")}>
                {tab === "signin" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <div className="px-8 py-8 space-y-5">

            {/* Email */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" value={form.email} onChange={e=>hc("email",e.target.value)} placeholder="Enter your Email"
                className={activeTab==="signin" ? inpActive : inp(errors.email)}/>
              {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <input type={form.showPassword?"text":"password"} value={form.password}
                  onChange={e=>hc("password",e.target.value)} placeholder="Enter your Password"
                  className={`${inp(errors.password)} pr-12`}/>
                <button type="button" onClick={()=>setForm(p=>({...p,showPassword:!p.showPassword}))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <EyeIcon open={form.showPassword}/>
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
            </div>

            {/* Create-only fields */}
            {activeTab === "create" && (<>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
                <div className="relative">
                  <input type={form.showConfirmPassword?"text":"password"} value={form.confirmPassword}
                    onChange={e=>hc("confirmPassword",e.target.value)} placeholder="Please confirm your Password"
                    className={`${inp(errors.confirmPassword)} pr-12`}/>
                  <button type="button" onClick={()=>setForm(p=>({...p,showConfirmPassword:!p.showConfirmPassword}))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <EyeIcon open={form.showConfirmPassword}/>
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-xs text-red-500">{errors.confirmPassword}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" value={form.name} onChange={e=>hc("name",e.target.value)} placeholder="Enter your Full Name" className={inp(errors.name)}/>
                {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">
                  Phone Number <span className="text-xs font-normal text-gray-400">(optional)</span>
                </label>
                <input type="tel" value={form.phone} onChange={e=>hc("phone",e.target.value)} placeholder="e.g. +91 98765 43210" className={inp(errors.phone)}/>
                {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
              </div>
            </>)}

            <button onClick={handleSubmit} disabled={loading}
              className="w-full py-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold tracking-wide transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2">
              {loading ? (activeTab==="signin" ? "Signing In…":"Creating Account…") : (activeTab==="signin" ? "Sign In":"Create Account")}
            </button>
          </div>
        </div>

        <p className="mt-6 text-xs text-gray-400">managesystems.in · Venue Management Platform</p>
      </div>

      {/* OTP Modal */}
      {verifying && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-8 space-y-5">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h2 className="text-lg font-bold text-gray-900">Verify your email</h2>
              <p className="text-sm text-gray-500">We sent a 6-digit code to</p>
              <p className="text-sm font-semibold text-indigo-600 break-all">{form.email}</p>
              <p className="text-xs text-gray-400">Code expires in 15 minutes</p>
              {/* Demo hint inside modal */}
              <p className="text-xs text-amber-600 bg-amber-50 rounded-lg px-3 py-1.5">
                Demo OTP: <code className="font-bold font-mono">482910</code>
              </p>
            </div>
            <input type="text" inputMode="numeric" maxLength={6} value={otp}
              onChange={e=>{ setOtp(e.target.value.replace(/\D/g,"")); setOtpError(""); }}
              placeholder="000000"
              className={["w-full px-4 py-4 rounded-lg border text-center text-2xl font-bold tracking-[0.6em]",
                "text-gray-800 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors",
                otpError && otpError !== "New code sent!" ? "border-red-400 bg-red-50" : "border-gray-200",
              ].join(" ")}/>
            {otpError && <p className={`text-xs text-center font-medium ${otpError==="New code sent!" ? "text-indigo-600":"text-red-500"}`}>{otpError}</p>}
            <button onClick={handleVerifyOtp} disabled={otpLoading||otp.length!==6}
              className="w-full py-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors">
              {otpLoading ? "Verifying…" : "Verify Email"}
            </button>
            <div className="flex items-center justify-between text-xs">
              <button onClick={handleResend} disabled={resendCooldown>0}
                className={`font-medium transition-colors ${resendCooldown>0 ? "text-gray-300 cursor-not-allowed":"text-indigo-600 hover:text-indigo-700"}`}>
                {resendCooldown>0 ? `Resend in ${resendCooldown}s` : "Resend code"}
              </button>
              <button onClick={()=>{setVerifying(false);setOtp("");setOtpError("");}} className="text-gray-400 hover:text-gray-600">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
