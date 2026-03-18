// src/pages/SetupWizard.tsx
// DEMO MODE — import from mockApi. To use real API swap import to axiosConfig.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/mockApi"; // 🔁 swap to "../api/axiosConfig" for production

interface BusinessForm { businessName:string; businessType:string; country:string; city:string; address:string; website:string }
interface VenueForm    { venueName:string; venueType:string; capacity:string; description:string; openTime:string; closeTime:string }

const BUSINESS_TYPES = ["Wedding & Events Venue","Sports & Recreation Center","Conference & Meeting Rooms","Restaurant & Banquet Hall","Co-working Space","Studio (Photo/Music/Dance)","Other"];
const VENUE_TYPES    = ["Indoor Hall","Outdoor Ground","Rooftop","Poolside","Conference Room","Studio","Sports Court","Other"];

function StepDot({ n, current, label }: { n:number; current:number; label:string }) {
  const done=current>n, active=current===n;
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className={["w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
        done?"bg-white text-indigo-600 shadow-md":active?"bg-white text-indigo-600 ring-4 ring-indigo-200 shadow-md":"bg-indigo-400/40 text-white",
      ].join(" ")}>
        {done?(<svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>):n}
      </div>
      <span className={`text-xs font-medium ${active||done?"text-white":"text-indigo-200"}`}>{label}</span>
    </div>
  );
}

function Field({ label, error, children }: { label:string; error?:string; children:React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      {children}
      {error&&<p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default function SetupWizard() {
  const [step,setStep]=useState(1);
  const [loading,setLoading]=useState(false);
  const [biz,setBiz]=useState<BusinessForm>({businessName:"",businessType:"",country:"",city:"",address:"",website:""});
  const [venue,setVenue]=useState<VenueForm>({venueName:"",venueType:"",capacity:"",description:"",openTime:"09:00",closeTime:"22:00"});
  const [bizErr,setBizErr]=useState<Partial<BusinessForm>>({});
  const [venErr,setVenErr]=useState<Partial<VenueForm>>({});
  const navigate=useNavigate();

  const inp=(err?:string)=>`w-full px-4 py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-150 ${err?"border-red-400":"border-gray-200"}`;

  const validateBiz=()=>{
    const e:Partial<BusinessForm>={};
    if(!biz.businessName.trim()) e.businessName="Required.";
    if(!biz.businessType)        e.businessType="Select a type.";
    if(!biz.city.trim())         e.city="Required.";
    setBizErr(e); return!Object.keys(e).length;
  };
  const validateVen=()=>{
    const e:Partial<VenueForm>={};
    if(!venue.venueName.trim())                    e.venueName="Required.";
    if(!venue.venueType)                           e.venueType="Select a type.";
    if(!venue.capacity||isNaN(Number(venue.capacity))) e.capacity="Enter a valid number.";
    setVenErr(e); return!Object.keys(e).length;
  };

  const handleFinish=async()=>{
    setLoading(true);
    try {
      await api.post("/v1/org/setup",{ business:biz, venue:{...venue,capacity:Number(venue.capacity)} });
      navigate("/dashboard");
    } catch { alert("Setup failed. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-slate-50 flex flex-col items-center justify-center px-4 py-12">
      {/* Brand */}
      <div className="flex items-center gap-2.5 mb-8">
        <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
            <rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>
          </svg>
        </div>
        <div className="leading-tight">
          <span className="block text-lg font-bold text-gray-900">Manage<span className="text-indigo-600">Systems</span></span>
          <span className="block text-[10px] text-gray-400 font-medium tracking-widest uppercase">Venue Platform</span>
        </div>
      </div>

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-700 to-indigo-500 px-8 pt-8 pb-7 text-white">
          <h1 className="text-xl font-bold tracking-tight">Set Up Your Venue Business</h1>
          <p className="text-sm text-indigo-200 mt-1">Complete your profile on <span className="font-semibold text-white">managesystems.in</span></p>
          <div className="flex items-center gap-0 mt-6">
            <StepDot n={1} current={step} label="Business"/>
            <div className={`flex-1 h-0.5 mb-5 mx-2 transition-colors duration-300 ${step>1?"bg-white":"bg-indigo-400/40"}`}/>
            <StepDot n={2} current={step} label="Venue"/>
            <div className={`flex-1 h-0.5 mb-5 mx-2 transition-colors duration-300 ${step>2?"bg-white":"bg-indigo-400/40"}`}/>
            <StepDot n={3} current={step} label="Go Live"/>
          </div>
        </div>

        <div className="px-8 py-8 space-y-5">
          {step===1&&(<>
            <Field label="Business Name" error={bizErr.businessName}><input value={biz.businessName} onChange={e=>setBiz(p=>({...p,businessName:e.target.value}))} placeholder="e.g. Skyline Events Co." className={inp(bizErr.businessName)}/></Field>
            <Field label="Business Type" error={bizErr.businessType}><select value={biz.businessType} onChange={e=>setBiz(p=>({...p,businessType:e.target.value}))} className={inp(bizErr.businessType)}><option value="">Select type…</option>{BUSINESS_TYPES.map(t=><option key={t}>{t}</option>)}</select></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Country"><input value={biz.country} onChange={e=>setBiz(p=>({...p,country:e.target.value}))} placeholder="India" className={inp()}/></Field>
              <Field label="City" error={bizErr.city}><input value={biz.city} onChange={e=>setBiz(p=>({...p,city:e.target.value}))} placeholder="Mumbai" className={inp(bizErr.city)}/></Field>
            </div>
            <Field label="Address"><input value={biz.address} onChange={e=>setBiz(p=>({...p,address:e.target.value}))} placeholder="Street / Area" className={inp()}/></Field>
            <Field label="Website (optional)"><input type="url" value={biz.website} onChange={e=>setBiz(p=>({...p,website:e.target.value}))} placeholder="https://yoursite.com" className={inp()}/></Field>
            <button onClick={()=>{if(validateBiz())setStep(2);}} className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors">Continue →</button>
          </>)}

          {step===2&&(<>
            <Field label="Venue Name" error={venErr.venueName}><input value={venue.venueName} onChange={e=>setVenue(p=>({...p,venueName:e.target.value}))} placeholder="e.g. Grand Terrace Hall" className={inp(venErr.venueName)}/></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Venue Type" error={venErr.venueType}><select value={venue.venueType} onChange={e=>setVenue(p=>({...p,venueType:e.target.value}))} className={inp(venErr.venueType)}><option value="">Select…</option>{VENUE_TYPES.map(t=><option key={t}>{t}</option>)}</select></Field>
              <Field label="Capacity" error={venErr.capacity}><input type="number" min={1} value={venue.capacity} onChange={e=>setVenue(p=>({...p,capacity:e.target.value}))} placeholder="200" className={inp(venErr.capacity)}/></Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Opens at"><input type="time" value={venue.openTime} onChange={e=>setVenue(p=>({...p,openTime:e.target.value}))} className={inp()}/></Field>
              <Field label="Closes at"><input type="time" value={venue.closeTime} onChange={e=>setVenue(p=>({...p,closeTime:e.target.value}))} className={inp()}/></Field>
            </div>
            <Field label="Description (optional)"><textarea rows={3} value={venue.description} onChange={e=>setVenue(p=>({...p,description:e.target.value}))} placeholder="What makes this venue special?" className={`${inp()} resize-none`}/></Field>
            <div className="flex gap-3">
              <button onClick={()=>setStep(1)} className="flex-1 py-3.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-600 text-sm font-medium">← Back</button>
              <button onClick={()=>{if(validateVen())setStep(3);}} className="flex-1 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold">Continue →</button>
            </div>
          </>)}

          {step===3&&(<>
            <div className="text-center py-2 space-y-2">
              <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900">Looking good!</h2>
              <p className="text-sm text-gray-500">Review your setup before going live on ManageSystems.</p>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Business</p>
                <p className="text-sm font-semibold text-gray-800">{biz.businessName}</p>
                <p className="text-xs text-gray-500">{biz.businessType} · {biz.city}{biz.country?`, ${biz.country}`:""}</p>
              </div>
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">First Venue</p>
                <p className="text-sm font-semibold text-gray-800">{venue.venueName}</p>
                <p className="text-xs text-gray-500">{venue.venueType} · Capacity {venue.capacity} · {venue.openTime}–{venue.closeTime}</p>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={()=>setStep(2)} className="flex-1 py-3.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-600 text-sm font-medium">← Back</button>
              <button onClick={handleFinish} disabled={loading} className="flex-1 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold">{loading?"Launching…":"🚀 Launch Dashboard"}</button>
            </div>
          </>)}
        </div>
      </div>
      <p className="mt-6 text-xs text-gray-400">managesystems.in · You can update these details anytime from Settings.</p>
    </div>
  );
}
