// VenueServices.tsx  —  Content area for venue operations
// Navigation is now handled by SidebarLayout — no tab bar needed here.
// Route: /venue-services/:tab  (venues | bookings | staff | packages)
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

const inputCls = (err?: string) =>
  `w-full px-4 py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-400 bg-white
   focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors duration-150
   ${err ? "border-red-400" : "border-gray-200"}`;

function Field({ label, error, hint, children }: { label:string; error?:string; hint?:string; children:React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-gray-700">
        {label}{hint&&<span className="ml-1.5 text-xs font-normal text-gray-400">{hint}</span>}
      </label>
      {children}
      {error&&<p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function PageHeader({ title, sub, action }: { title:string; sub:string; action?:{label:string;onClick:()=>void} }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div><h1 className="text-xl font-bold text-gray-900 tracking-tight">{title}</h1><p className="text-sm text-gray-500 mt-0.5">{sub}</p></div>
      {action&&(
        <button onClick={action.onClick}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          {action.label}
        </button>
      )}
    </div>
  );
}

function EmptyState({ icon, title, sub }: { icon:React.ReactNode; title:string; sub:string }) {
  return (
    <div className="text-center py-20 space-y-3">
      <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto text-gray-300">{icon}</div>
      <p className="text-sm font-semibold text-gray-500">{title}</p>
      <p className="text-xs text-gray-400 max-w-xs mx-auto">{sub}</p>
    </div>
  );
}

function SlideOver({ open, onClose, title, children, onSave, saving, saveLabel }: {
  open:boolean; onClose:()=>void; title:string; children:React.ReactNode; onSave:()=>void; saving:boolean; saveLabel:string;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose}/>
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 shrink-0">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">{children}</div>
        <div className="px-6 pb-6 pt-3 flex gap-3 border-t border-gray-100 shrink-0">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
          <button onClick={onSave} disabled={saving} className="flex-1 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white text-sm font-semibold">{saving?"Saving…":saveLabel}</button>
        </div>
      </div>
    </div>
  );
}

// ── VENUES ───────────────────────────────────────────────────────────────────
const VENUE_TYPES=["Indoor Hall","Outdoor Ground","Rooftop","Poolside","Conference Room","Studio","Sports Court","Other"];
interface Venue{id?:number;venueName:string;venueType:string;capacity:string;description:string;openTime:string;closeTime:string;status:string}

function VenuesTab(){
  const blank:Venue={venueName:"",venueType:"",capacity:"",description:"",openTime:"09:00",closeTime:"22:00",status:"active"};
  const [venues,setVenues]=useState<Venue[]>([
    {id:1,venueName:"Grand Terrace",venueType:"Indoor Hall",  capacity:"200",description:"Elegant banquet hall with chandeliers",   openTime:"09:00",closeTime:"23:00",status:"active"},
    {id:2,venueName:"Sky Lounge",   venueType:"Rooftop",      capacity:"80", description:"Rooftop lounge with panoramic city views",openTime:"16:00",closeTime:"00:00",status:"active"},
    {id:3,venueName:"Garden Arena", venueType:"Outdoor Ground",capacity:"400",description:"Sprawling outdoor event ground",          openTime:"08:00",closeTime:"22:00",status:"active"},
  ]);
  const [show,setShow]=useState(false);
  const [editing,setEditing]=useState<Venue|null>(null);
  const [form,setForm]=useState<Venue>(blank);
  const [errors,setErrors]=useState<Partial<Venue>>({});
  const [saving,setSaving]=useState(false);
  const f=(k:keyof Venue,v:string)=>{setForm(p=>({...p,[k]:v}));setErrors(p=>({...p,[k]:undefined}));};
  const validate=()=>{const e:Partial<Venue>={};if(!form.venueName.trim())e.venueName="Required.";if(!form.venueType)e.venueType="Select type.";if(!form.capacity||isNaN(Number(form.capacity)))e.capacity="Enter number.";setErrors(e);return!Object.keys(e).length;};
  const openAdd=()=>{setEditing(null);setForm(blank);setShow(true);};
  const openEdit=(v:Venue)=>{setEditing(v);setForm({...v});setShow(true);};
  const handleSave=async()=>{if(!validate())return;setSaving(true);try{if(editing?.id){await api.put(`/v1/venues/${editing.id}`,form);setVenues(vs=>vs.map(v=>v.id===editing.id?{...form,id:editing.id}:v));}else{const r=await api.post("/v1/venues",form);setVenues(vs=>[...vs,{...form,id:r.data.id}]);}setShow(false);}catch{alert("Save failed.");}finally{setSaving(false);}};
  const del=async(id?:number)=>{if(!id||!confirm("Remove venue?"))return;try{await api.delete(`/v1/venues/${id}`);setVenues(vs=>vs.filter(v=>v.id!==id));}catch{alert("Delete failed.");}};
  return(<>
    <PageHeader title="Manage Venues" sub={`${venues.length} venue${venues.length!==1?"s":""} under your business`} action={{label:"Add Venue",onClick:openAdd}}/>
    {venues.length===0?<EmptyState title="No venues yet" sub="Add your first venue to start managing bookings." icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>}/>:(
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {venues.map(v=>(
          <div key={v.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start"><div><h3 className="font-semibold text-gray-900">{v.venueName}</h3><p className="text-xs text-gray-400 mt-0.5">{v.venueType}</p></div><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${v.status==="active"?"bg-emerald-50 text-emerald-700":"bg-gray-100 text-gray-500"}`}>{v.status}</span></div>
            {v.description&&<p className="text-xs text-gray-500 leading-relaxed">{v.description}</p>}
            <div className="flex gap-4 text-xs text-gray-400"><span>👥 {v.capacity} pax</span><span>🕐 {v.openTime}–{v.closeTime}</span></div>
            <div className="flex gap-2 pt-1"><button onClick={()=>openEdit(v)} className="flex-1 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-600">Edit</button><button onClick={()=>del(v.id)} className="flex-1 py-2 rounded-lg border border-red-100 hover:bg-red-50 text-xs font-medium text-red-500">Remove</button></div>
          </div>
        ))}
      </div>
    )}
    <SlideOver open={show} onClose={()=>setShow(false)} title={editing?"Edit Venue":"Add Venue"} onSave={handleSave} saving={saving} saveLabel={editing?"Update Venue":"Add Venue"}>
      <Field label="Venue Name" error={errors.venueName}><input value={form.venueName} onChange={e=>f("venueName",e.target.value)} placeholder="e.g. Grand Hall" className={inputCls(errors.venueName)}/></Field>
      <div className="grid grid-cols-2 gap-3"><Field label="Type" error={errors.venueType}><select value={form.venueType} onChange={e=>f("venueType",e.target.value)} className={inputCls(errors.venueType)}><option value="">Select…</option>{VENUE_TYPES.map(t=><option key={t}>{t}</option>)}</select></Field><Field label="Capacity" error={errors.capacity}><input type="number" min={1} value={form.capacity} onChange={e=>f("capacity",e.target.value)} placeholder="200" className={inputCls(errors.capacity)}/></Field></div>
      <div className="grid grid-cols-2 gap-3"><Field label="Opens at"><input type="time" value={form.openTime} onChange={e=>f("openTime",e.target.value)} className={inputCls()}/></Field><Field label="Closes at"><input type="time" value={form.closeTime} onChange={e=>f("closeTime",e.target.value)} className={inputCls()}/></Field></div>
      <Field label="Description" hint="(optional)"><textarea rows={3} value={form.description} onChange={e=>f("description",e.target.value)} placeholder="What makes this venue special?" className={`${inputCls()} resize-none`}/></Field>
      <Field label="Status"><select value={form.status} onChange={e=>f("status",e.target.value)} className={inputCls()}><option value="active">Active</option><option value="inactive">Inactive</option></select></Field>
    </SlideOver>
  </>);
}

// ── BOOKINGS ──────────────────────────────────────────────────────────────────
type BookingStatus="confirmed"|"pending"|"cancelled";
interface Booking{id:string;customerName:string;venueName:string;date:string;time:string;guests:number;status:BookingStatus;amount:number;package?:string}
const statusStyle:Record<BookingStatus,string>={confirmed:"bg-emerald-50 text-emerald-700",pending:"bg-amber-50 text-amber-700",cancelled:"bg-red-50 text-red-500"};

function BookingsTab(){
  const [bookings]=useState<Booking[]>([
    {id:"B001",customerName:"Priya Sharma",venueName:"Grand Terrace",date:"Today",   time:"6:00 PM", guests:80, status:"confirmed",amount:45000,package:"Gold Wedding"},
    {id:"B002",customerName:"Rohit Mehta", venueName:"Sky Lounge",   date:"Today",   time:"8:00 PM", guests:30, status:"pending",  amount:18000},
    {id:"B003",customerName:"Anita Patel", venueName:"Garden Arena", date:"Tomorrow",time:"11:00 AM",guests:150,status:"confirmed",amount:72000,package:"Silver Wedding"},
    {id:"B004",customerName:"Suresh Kumar",venueName:"Grand Terrace",date:"Mar 22",  time:"7:00 PM", guests:200,status:"confirmed",amount:95000,package:"Platinum"},
    {id:"B005",customerName:"Meera Joshi", venueName:"Sky Lounge",   date:"Mar 25",  time:"5:00 PM", guests:25, status:"cancelled",amount:12000},
  ]);
  const [filter,setFilter]=useState<BookingStatus|"all">("all");
  const filtered=filter==="all"?bookings:bookings.filter(b=>b.status===filter);
  const count=(s:BookingStatus)=>bookings.filter(b=>b.status===s).length;
  return(<>
    <PageHeader title="Bookings" sub={`${bookings.length} total bookings`} action={{label:"New Booking",onClick:()=>{}}}/>
    <div className="flex gap-2 mb-5 flex-wrap">
      {(["all","confirmed","pending","cancelled"] as const).map(s=>(
        <button key={s} onClick={()=>setFilter(s)} className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors capitalize ${filter===s?"bg-teal-600 text-white":"bg-white border border-gray-200 text-gray-500 hover:border-teal-300"}`}>
          {s==="all"?`All (${bookings.length})`:s==="confirmed"?`Confirmed (${count("confirmed")})`:s==="pending"?`Pending (${count("pending")})`:`Cancelled (${count("cancelled")})`}
        </button>
      ))}
    </div>
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <tr>{["Booking","Venue","Date & Time","Guests","Package","Amount","Status"].map(h=><th key={h} className="px-5 py-3 text-left whitespace-nowrap">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map(b=>(
              <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 text-xs font-bold shrink-0">{b.customerName.split(" ").map(n=>n[0]).join("").slice(0,2)}</div><div><p className="font-medium text-gray-800 whitespace-nowrap">{b.customerName}</p><p className="text-xs text-gray-400">{b.id}</p></div></div></td>
                <td className="px-5 py-4 text-gray-600 whitespace-nowrap">{b.venueName}</td>
                <td className="px-5 py-4 text-gray-600 whitespace-nowrap">{b.date} · {b.time}</td>
                <td className="px-5 py-4 text-gray-600">{b.guests}</td>
                <td className="px-5 py-4 text-gray-400 text-xs">{b.package||"—"}</td>
                <td className="px-5 py-4 font-semibold text-gray-800 whitespace-nowrap">₹{b.amount.toLocaleString("en-IN")}</td>
                <td className="px-5 py-4"><span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${statusStyle[b.status]}`}>{b.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filtered.length===0&&<div className="py-12 text-center text-sm text-gray-400">No {filter} bookings.</div>}
    </div>
  </>);
}

// ── STAFF ─────────────────────────────────────────────────────────────────────
const STAFF_ROLES=["Manager","Event Coordinator","Security","Catering Staff","Cleaning","AV Technician","Receptionist","Other"];
interface Staff{id?:number;name:string;role:string;email:string;phone:string;assignedVenue:string;status:string}

function StaffTab(){
  const blank:Staff={name:"",role:"",email:"",phone:"",assignedVenue:"",status:"active"};
  const [staff,setStaff]=useState<Staff[]>([
    {id:1,name:"Ramesh Patil", role:"Manager",          email:"ramesh@venue.com",phone:"+91 98000 11111",assignedVenue:"Grand Terrace",status:"active"},
    {id:2,name:"Sunita Nair",  role:"Event Coordinator",email:"sunita@venue.com",phone:"+91 98000 22222",assignedVenue:"Sky Lounge",   status:"active"},
    {id:3,name:"Ajay Singh",   role:"Security",         email:"ajay@venue.com",  phone:"+91 98000 33333",assignedVenue:"All Venues",   status:"active"},
    {id:4,name:"Kavita Sharma",role:"Receptionist",     email:"kavita@venue.com",phone:"+91 98000 44444",assignedVenue:"Grand Terrace",status:"inactive"},
  ]);
  const [show,setShow]=useState(false);
  const [editing,setEditing]=useState<Staff|null>(null);
  const [form,setForm]=useState<Staff>(blank);
  const [errors,setErrors]=useState<Partial<Staff>>({});
  const [saving,setSaving]=useState(false);
  const f=(k:keyof Staff,v:string)=>{setForm(p=>({...p,[k]:v}));setErrors(p=>({...p,[k]:undefined}));};
  const validate=()=>{const e:Partial<Staff>={};if(!form.name.trim())e.name="Required.";if(!form.role)e.role="Select role.";if(!form.email.includes("@"))e.email="Valid email.";setErrors(e);return!Object.keys(e).length;};
  const openAdd=()=>{setEditing(null);setForm(blank);setShow(true);};
  const openEdit=(s:Staff)=>{setEditing(s);setForm({...s});setShow(true);};
  const handleSave=async()=>{if(!validate())return;setSaving(true);try{if(editing?.id){await api.put(`/v1/staff/${editing.id}`,form);setStaff(s=>s.map(m=>m.id===editing.id?{...form,id:editing.id}:m));}else{const r=await api.post("/v1/staff",form);setStaff(s=>[...s,{...form,id:r.data.id}]);}setShow(false);}catch{alert("Save failed.");}finally{setSaving(false);}};
  const del=async(id?:number)=>{if(!id||!confirm("Remove?"))return;try{await api.delete(`/v1/staff/${id}`);setStaff(s=>s.filter(m=>m.id!==id));}catch{alert("Failed.");}};
  return(<>
    <PageHeader title="Staff" sub={`${staff.length} team member${staff.length!==1?"s":""}`} action={{label:"Add Staff",onClick:openAdd}}/>
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {staff.length===0?<EmptyState title="No staff added" sub="Add team members and assign them to your venues." icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>}/>:(
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <tr>{["Name","Role","Email","Venue","Status",""].map(h=><th key={h} className="px-5 py-3 text-left">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {staff.map(m=>(
                <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 text-xs font-bold">{m.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</div><span className="font-medium text-gray-800 whitespace-nowrap">{m.name}</span></div></td>
                  <td className="px-5 py-4 text-gray-500">{m.role}</td>
                  <td className="px-5 py-4 text-gray-400 text-xs">{m.email}</td>
                  <td className="px-5 py-4 text-gray-500 whitespace-nowrap">{m.assignedVenue}</td>
                  <td className="px-5 py-4"><span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${m.status==="active"?"bg-emerald-50 text-emerald-700":"bg-gray-100 text-gray-500"}`}>{m.status}</span></td>
                  <td className="px-5 py-4"><div className="flex gap-3"><button onClick={()=>openEdit(m)} className="text-xs text-teal-600 hover:underline font-medium">Edit</button><button onClick={()=>del(m.id)} className="text-xs text-red-400 hover:underline font-medium">Remove</button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    <SlideOver open={show} onClose={()=>setShow(false)} title={editing?"Edit Staff":"Add Staff Member"} onSave={handleSave} saving={saving} saveLabel={editing?"Update":"Add Staff"}>
      <Field label="Full Name" error={errors.name}><input value={form.name} onChange={e=>f("name",e.target.value)} placeholder="e.g. Ramesh Patil" className={inputCls(errors.name)}/></Field>
      <Field label="Role" error={errors.role}><select value={form.role} onChange={e=>f("role",e.target.value)} className={inputCls(errors.role)}><option value="">Select role…</option>{STAFF_ROLES.map(r=><option key={r}>{r}</option>)}</select></Field>
      <Field label="Email" error={errors.email}><input type="email" value={form.email} onChange={e=>f("email",e.target.value)} placeholder="staff@company.com" className={inputCls(errors.email)}/></Field>
      <Field label="Phone" hint="(optional)"><input type="tel" value={form.phone} onChange={e=>f("phone",e.target.value)} placeholder="+91 98765 43210" className={inputCls()}/></Field>
      <Field label="Assigned Venue"><input value={form.assignedVenue} onChange={e=>f("assignedVenue",e.target.value)} placeholder="Grand Terrace or All Venues" className={inputCls()}/></Field>
      <Field label="Status"><select value={form.status} onChange={e=>f("status",e.target.value)} className={inputCls()}><option value="active">Active</option><option value="inactive">Inactive</option></select></Field>
    </SlideOver>
  </>);
}

// ── PACKAGES ──────────────────────────────────────────────────────────────────
interface Package{id?:number;name:string;venueId:string;price:string;duration:string;includes:string;maxGuests:string;isOffer:boolean;discount:string;status:string}

function PackagesTab(){
  const blank:Package={name:"",venueId:"",price:"",duration:"",includes:"",maxGuests:"",isOffer:false,discount:"",status:"active"};
  const [packages,setPackages]=useState<Package[]>([
    {id:1,name:"Silver Wedding",   venueId:"Grand Terrace",price:"45000",duration:"6 hrs",includes:"Décor, Catering (veg), AV",       maxGuests:"150",isOffer:false,discount:"",status:"active"},
    {id:2,name:"Gold Wedding",     venueId:"Grand Terrace",price:"85000",duration:"8 hrs",includes:"Premium décor, Full catering, DJ", maxGuests:"300",isOffer:false,discount:"",status:"active"},
    {id:3,name:"Sundowner Special",venueId:"Sky Lounge",   price:"25000",duration:"4 hrs",includes:"Cocktails, Finger food, Lighting", maxGuests:"60", isOffer:true, discount:"15",status:"active"},
    {id:4,name:"Corporate Day",    venueId:"Garden Arena", price:"35000",duration:"8 hrs",includes:"AV setup, Lunch, Team activities", maxGuests:"120",isOffer:false,discount:"",status:"active"},
  ]);
  const [show,setShow]=useState(false);
  const [editing,setEditing]=useState<Package|null>(null);
  const [form,setForm]=useState<Package>(blank);
  const [errors,setErrors]=useState<Partial<Package>>({});
  const [saving,setSaving]=useState(false);
  const f=(k:keyof Package,v:string|boolean)=>{setForm(p=>({...p,[k]:v}));setErrors(p=>({...p,[k]:undefined}));};
  const validate=()=>{const e:Partial<Package>={};if(!form.name.trim())e.name="Required.";if(!form.price||isNaN(Number(form.price)))e.price="Enter valid price.";setErrors(e);return!Object.keys(e).length;};
  const openAdd=()=>{setEditing(null);setForm(blank);setShow(true);};
  const openEdit=(p:Package)=>{setEditing(p);setForm({...p});setShow(true);};
  const handleSave=async()=>{if(!validate())return;setSaving(true);try{if(editing?.id){await api.put(`/v1/packages/${editing.id}`,form);setPackages(ps=>ps.map(p=>p.id===editing.id?{...form,id:editing.id}:p));}else{const r=await api.post("/v1/packages",form);setPackages(ps=>[...ps,{...form,id:r.data.id}]);}setShow(false);}catch{alert("Save failed.");}finally{setSaving(false);}};
  const del=async(id?:number)=>{if(!id||!confirm("Remove package?"))return;try{await api.delete(`/v1/packages/${id}`);setPackages(ps=>ps.filter(p=>p.id!==id));}catch{alert("Failed.");}};
  return(<>
    <PageHeader title="Packages & Offers" sub={`${packages.length} package${packages.length!==1?"s":""} available`} action={{label:"Add Package",onClick:openAdd}}/>
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {packages.map(pkg=>(
        <div key={pkg.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between gap-2">
            <div><h3 className="font-semibold text-gray-900">{pkg.name}</h3><p className="text-xs text-gray-400 mt-0.5">{pkg.venueId}</p></div>
            <div className="flex flex-col items-end gap-1 shrink-0">
              {pkg.isOffer&&pkg.discount&&<span className="text-xs px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 font-semibold">{pkg.discount}% OFF</span>}
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${pkg.status==="active"?"bg-emerald-50 text-emerald-700":"bg-gray-100 text-gray-500"}`}>{pkg.status}</span>
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">₹{Number(pkg.price).toLocaleString("en-IN")}{pkg.isOffer&&pkg.discount&&<span className="text-sm font-normal text-gray-400 line-through ml-2">₹{Math.round(Number(pkg.price)/(1-Number(pkg.discount)/100)).toLocaleString("en-IN")}</span>}</p>
          <div className="text-xs text-gray-500 space-y-1"><p>⏱ {pkg.duration} · 👥 Up to {pkg.maxGuests} guests</p>{pkg.includes&&<p className="text-gray-400 leading-relaxed">{pkg.includes}</p>}</div>
          <div className="flex gap-2 pt-1"><button onClick={()=>openEdit(pkg)} className="flex-1 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-600">Edit</button><button onClick={()=>del(pkg.id)} className="flex-1 py-2 rounded-lg border border-red-100 hover:bg-red-50 text-xs font-medium text-red-500">Remove</button></div>
        </div>
      ))}
    </div>
    <SlideOver open={show} onClose={()=>setShow(false)} title={editing?"Edit Package":"Add Package / Offer"} onSave={handleSave} saving={saving} saveLabel={editing?"Update":"Add Package"}>
      <Field label="Package Name" error={errors.name}><input value={form.name} onChange={e=>f("name",e.target.value)} placeholder="Gold Wedding Package" className={inputCls(errors.name)}/></Field>
      <Field label="Venue"><input value={form.venueId} onChange={e=>f("venueId",e.target.value)} placeholder="Venue name" className={inputCls()}/></Field>
      <div className="grid grid-cols-2 gap-3"><Field label="Price (₹)" error={errors.price}><input type="number" min={0} value={form.price} onChange={e=>f("price",e.target.value)} placeholder="45000" className={inputCls(errors.price)}/></Field><Field label="Duration"><input value={form.duration} onChange={e=>f("duration",e.target.value)} placeholder="6 hrs" className={inputCls()}/></Field></div>
      <Field label="Max Guests"><input type="number" min={1} value={form.maxGuests} onChange={e=>f("maxGuests",e.target.value)} placeholder="150" className={inputCls()}/></Field>
      <Field label="Includes" hint="(optional)"><textarea rows={2} value={form.includes} onChange={e=>f("includes",e.target.value)} placeholder="Décor, Catering…" className={`${inputCls()} resize-none`}/></Field>
      <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50"><input type="checkbox" id="isOffer" checked={form.isOffer} onChange={e=>f("isOffer",e.target.checked)} className="accent-teal-600 w-4 h-4"/><label htmlFor="isOffer" className="text-sm font-medium text-gray-700 cursor-pointer">Mark as Special Offer</label></div>
      {form.isOffer&&<Field label="Discount %"><input type="number" min={1} max={99} value={form.discount} onChange={e=>f("discount",e.target.value)} placeholder="15" className={inputCls()}/></Field>}
      <Field label="Status"><select value={form.status} onChange={e=>f("status",e.target.value)} className={inputCls()}><option value="active">Active</option><option value="inactive">Inactive</option></select></Field>
    </SlideOver>
  </>);
}

// ── Root ──────────────────────────────────────────────────────────────────────
type TabKey="venues"|"bookings"|"staff"|"packages";

export default function VenueServices(){
  const {tab}=useParams<{tab?:string}>();
  const navigate=useNavigate();
  const active=(tab as TabKey)||"venues";
  if(!["venues","bookings","staff","packages"].includes(active)){navigate("/venue-services/venues",{replace:true});return null;}
  return(
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      {active==="venues"   &&<VenuesTab/>}
      {active==="bookings" &&<BookingsTab/>}
      {active==="staff"    &&<StaffTab/>}
      {active==="packages" &&<PackagesTab/>}
    </div>
  );
}
