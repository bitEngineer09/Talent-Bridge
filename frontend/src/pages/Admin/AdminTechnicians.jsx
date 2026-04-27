import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Wrench, Phone, CheckCircle2, XCircle, Search,
  Users, X, Pencil, Trash2,
  ToggleLeft, ToggleRight, ChevronDown, AlertTriangle
} from "lucide-react";
import useTechnicians from "../../hooks/Technicians/useTechnicians";
import useUpdateTechnician from "../../hooks/Technicians/useUpdateTechnician";
import useDeleteTechnician from "../../hooks/Technicians/useDeleteTechnician";

const CATEGORIES = [
  "AC", "Plumbing", "Electrical Repair", "Home Cleaning",
  "Electronics Installation", "Electronics Repair",
  "Salon Services - Men", "Salon Services - Women",
  "Spa & Massage - Men", "Spa & Massage - Women",
];

const SPEC_COLORS = {
  "AC":                       { bg: "bg-cyan-400/10",   border: "border-cyan-400/20",   text: "text-cyan-400",   dot: "bg-cyan-400"    },
  "Plumbing":                 { bg: "bg-blue-400/10",   border: "border-blue-400/20",   text: "text-blue-400",   dot: "bg-blue-400"    },
  "Electrical Repair":        { bg: "bg-amber-400/10",  border: "border-amber-400/20",  text: "text-amber-400",  dot: "bg-amber-400"   },
  "Home Cleaning":            { bg: "bg-emerald-400/10",border: "border-emerald-400/20",text: "text-emerald-400",dot: "bg-emerald-400" },
  "Electronics Installation": { bg: "bg-violet-400/10", border: "border-violet-400/20", text: "text-violet-400", dot: "bg-violet-400"  },
  "Electronics Repair":       { bg: "bg-purple-400/10", border: "border-purple-400/20", text: "text-purple-400", dot: "bg-purple-400"  },
  "Salon Services - Men":     { bg: "bg-sky-400/10",    border: "border-sky-400/20",    text: "text-sky-400",    dot: "bg-sky-400"     },
  "Salon Services - Women":   { bg: "bg-pink-400/10",   border: "border-pink-400/20",   text: "text-pink-400",   dot: "bg-pink-400"    },
  "Spa & Massage - Men":      { bg: "bg-teal-400/10",   border: "border-teal-400/20",   text: "text-teal-400",   dot: "bg-teal-400"    },
  "Spa & Massage - Women":    { bg: "bg-[#FF6B00]/10",  border: "border-[#FF6B00]/20",  text: "text-[#FF6B00]",  dot: "bg-[#FF6B00]"   },
};
const getColor = (spec) => SPEC_COLORS[spec] || { bg: "bg-white/5", border: "border-white/8", text: "text-white/35", dot: "bg-white/20" };
const initials = (name) => name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

const inputClass = `w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-sm text-white/70
  placeholder-white/25 focus:outline-none focus:border-[#FF6B00]/50 focus:ring-1 focus:ring-[#FF6B00]/10 transition-all duration-200`;

// ── Delete Confirm Modal ─────────────────────────────────────────────────────
const DeleteModal = ({ tech, onClose, onConfirm, isPending }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(5,5,5,0.75)", backdropFilter: "blur(4px)" }}>
    <div className="bg-[#161B22] border border-white/5 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-red-500 to-red-400" />
      <div className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0"><AlertTriangle size={18} className="text-red-400" /></div>
          <div><h3 className="text-sm font-extrabold text-white">Delete Technician?</h3><p className="text-xs text-white/30 mt-0.5">This action cannot be undone.</p></div>
          <button onClick={onClose} className="ml-auto text-white/20 hover:text-white/50 transition-colors"><X size={15} /></button>
        </div>
        <div className="bg-red-500/8 border border-red-500/15 rounded-xl p-3 mb-4">
          <p className="text-xs font-bold text-red-400">{tech.name}</p>
          <p className="text-[11px] text-white/30 mt-0.5">{tech.specialization} · +91 {tech.phone}</p>
        </div>
        <div className="flex gap-2.5">
          <button onClick={onClose} disabled={isPending} className="flex-1 py-2.5 rounded-xl border border-white/8 text-sm font-bold text-white/40 hover:bg-white/5 transition-all disabled:opacity-40">Cancel</button>
          <button onClick={onConfirm} disabled={isPending} className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition-all disabled:opacity-60 flex items-center justify-center gap-1.5">
            {isPending ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Deleting…</> : <><Trash2 size={13} /> Delete</>}
          </button>
        </div>
      </div>
    </div>
  </div>
);

// ── Edit Modal ───────────────────────────────────────────────────────────────
const EditModal = ({ tech, onClose, onSave, isPending }) => {
  const [form, setForm] = useState({ name: tech.name, phone: tech.phone, specialization: tech.specialization, isAvailable: tech.isAvailable });
  const [errors, setErrors] = useState({});

  const set = (key, val) => { setForm((p) => ({ ...p, [key]: val })); setErrors((p) => ({ ...p, [key]: "" })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    else if (form.name.trim().length > 30) e.name = "Max 30 characters";
    if (!form.phone.trim()) e.phone = "Phone is required";
    else if (!/^\d{10}$/.test(form.phone.trim())) e.phone = "Enter valid 10-digit number";
    if (!form.specialization) e.specialization = "Select a specialization";
    return e;
  };

  const handleSave = () => { const e = validate(); if (Object.keys(e).length) { setErrors(e); return; } onSave({ id: tech.id, data: form }); };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(5,5,5,0.75)", backdropFilter: "blur(4px)" }}>
      <div className="bg-[#161B22] border border-white/5 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden" style={{ maxHeight: "90vh", overflowY: "auto" }}>
        <div className="h-1 w-full bg-gradient-to-r from-[#FF6B00] to-[#FF8C35]" />
        <div className="p-5">
          <div className="flex items-center justify-between mb-5">
            <div><h3 className="text-base font-extrabold text-white">Edit Technician</h3><p className="text-[11px] text-white/30 mt-0.5">Update technician details</p></div>
            <button onClick={onClose} disabled={isPending} className="text-white/20 hover:text-white/50 transition-colors p-1 rounded-lg hover:bg-white/5"><X size={15} /></button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-white/30 uppercase tracking-wider mb-1.5 block">Full Name</label>
              <input type="text" maxLength={30} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Rahul Sharma"
                className={`${inputClass} ${errors.name ? "border-red-400/30 bg-red-400/5" : ""}`} />
              <div className="flex justify-between mt-1">
                {errors.name && <p className="text-[11px] text-red-400">{errors.name}</p>}
                <p className="text-[10px] text-white/20 ml-auto">{form.name.length}/30</p>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-white/30 uppercase tracking-wider mb-1.5 block">Phone</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-white/25">+91</span>
                <input type="tel" maxLength={10} value={form.phone} onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))} placeholder="9876543210"
                  className={`${inputClass} pl-10 ${errors.phone ? "border-red-400/30 bg-red-400/5" : ""}`} />
              </div>
              {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="text-[10px] font-bold text-white/30 uppercase tracking-wider mb-1.5 block">Specialization</label>
              <div className="relative">
                <select value={form.specialization} onChange={(e) => set("specialization", e.target.value)}
                  className={`${inputClass} appearance-none cursor-pointer pr-8 ${errors.specialization ? "border-red-400/30 bg-red-400/5" : ""} ${!form.specialization ? "text-white/25" : "text-white/70"}`}
                  style={{ backgroundColor: "#161B22" }}>
                  <option value="" disabled hidden style={{ background: "#161B22" }}>Select specialization</option>
                  {CATEGORIES.map((c) => <option key={c} value={c} style={{ background: "#161B22", color: "#ffffffb3" }}>{c}</option>)}
                </select>
                <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none" />
              </div>
              {errors.specialization && <p className="text-[11px] text-red-400 mt-1">{errors.specialization}</p>}
            </div>

            <div className="flex items-center justify-between bg-white/4 border border-white/8 rounded-xl p-3.5">
              <div><p className="text-xs font-bold text-white/60">Availability</p><p className="text-[11px] text-white/25 mt-0.5">{form.isAvailable ? "Currently available" : "Currently unavailable"}</p></div>
              <button type="button" onClick={() => set("isAvailable", !form.isAvailable)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-all ${form.isAvailable ? "bg-emerald-400/10 border-emerald-400/20 text-emerald-400 hover:bg-emerald-400/15" : "bg-white/5 border-white/8 text-white/30 hover:bg-white/8"}`}>
                {form.isAvailable ? <><ToggleRight size={15} className="text-emerald-400" /> Available</> : <><ToggleLeft size={15} /> Unavailable</>}
              </button>
            </div>
          </div>

          <div className="flex gap-2.5 mt-5">
            <button onClick={onClose} disabled={isPending} className="flex-1 py-3 rounded-xl border border-white/8 text-sm font-bold text-white/40 hover:bg-white/5 transition-all disabled:opacity-40">Cancel</button>
            <button onClick={handleSave} disabled={isPending}
              className="flex-1 py-3 rounded-xl bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-[0.98] text-white text-sm font-bold transition-all shadow-md shadow-orange-900/30 disabled:opacity-60 flex items-center justify-center gap-1.5">
              {isPending ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving…</> : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Technician Card ──────────────────────────────────────────────────────────
const TechCard = ({ tech, onEdit, onDelete }) => {
  const c = getColor(tech.specialization);
  return (
    <div className="bg-[#161B22] border border-white/5 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-white/10 transition-all duration-200 group flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-xl ${c.bg} ${c.border} border flex items-center justify-center shrink-0 text-xs font-extrabold ${c.text}`}>
          {initials(tech.name)}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-extrabold text-white/80 truncate leading-tight">{tech.name}</p>
          <div className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${tech.isAvailable ? "bg-emerald-400/10 border-emerald-400/20 text-emerald-400" : "bg-white/5 border-white/8 text-white/25"}`}>
            {tech.isAvailable ? <><CheckCircle2 size={9} /> Available</> : <><XCircle size={9} /> Unavailable</>}
          </div>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150 shrink-0">
          <button onClick={() => onEdit(tech)} className="w-7 h-7 rounded-lg bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center text-[#FF6B00] hover:bg-[#FF6B00]/15 transition-all">
            <Pencil size={11} />
          </button>
          <button onClick={() => onDelete(tech)} className="w-7 h-7 rounded-lg bg-red-500/10 border border-red-500/15 flex items-center justify-center text-red-400 hover:bg-red-500/15 transition-all">
            <Trash2 size={11} />
          </button>
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-xs text-white/30">
          <Phone size={11} className="text-[#FF6B00]/40 shrink-0" />
          <span className="font-medium">+91 {tech.phone}</span>
        </div>
        <div className="flex items-center gap-2">
          <Wrench size={11} className={`${c.text} shrink-0`} />
          <span className={`text-xs font-semibold ${c.text}`}>{tech.specialization}</span>
        </div>
      </div>
    </div>
  );
};

// ── Main Page ────────────────────────────────────────────────────────────────
const AdminTechnicians = () => {
  const navigate = useNavigate();
  const { technicians = [], isLoading } = useTechnicians();
  const { updateTechnician, isPending: isUpdating } = useUpdateTechnician();
  const { deleteTechnician, isPending: isDeleting } = useDeleteTechnician();

  const [search, setSearch] = useState("");
  const [availFilter, setAvailFilter] = useState("all");
  const [editTech, setEditTech] = useState(null);
  const [deleteTech, setDeleteTech] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return technicians.filter((t) => {
      const matchSearch = !q || t.name.toLowerCase().includes(q) || t.phone.includes(q) || t.specialization.toLowerCase().includes(q);
      const matchAvail = availFilter === "all" || (availFilter === "available" && t.isAvailable) || (availFilter === "unavailable" && !t.isAvailable);
      return matchSearch && matchAvail;
    });
  }, [technicians, search, availFilter]);

  const grouped = useMemo(() => {
    const map = {};
    filtered.forEach((t) => { if (!map[t.specialization]) map[t.specialization] = []; map[t.specialization].push(t); });
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  const totalAvailable = technicians.filter((t) => t.isAvailable).length;

  return (
    <>
      {editTech && <EditModal tech={editTech} onClose={() => !isUpdating && setEditTech(null)} onSave={({ id, data }) => updateTechnician({ id, data }, { onSuccess: () => setEditTech(null) })} isPending={isUpdating} />}
      {deleteTech && <DeleteModal tech={deleteTech} onClose={() => !isDeleting && setDeleteTech(null)} onConfirm={() => deleteTechnician(deleteTech.id, { onSuccess: () => setDeleteTech(null) })} isPending={isDeleting} />}

      <div className="min-h-screen bg-[#0D1117] p-4 sm:p-6 pb-16">
        <div className="max-w-5xl mx-auto">

          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1">Admin</p>
              <h1 className="text-2xl font-extrabold text-white tracking-tight">All Technicians</h1>
              <p className="text-xs text-white/30 mt-1">{technicians.length} registered · {totalAvailable} available</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: "Total",       value: technicians.length,                 color: "text-white/70",   bg: "bg-[#161B22]"       },
              { label: "Available",   value: totalAvailable,                      color: "text-emerald-400", bg: "bg-emerald-400/10"  },
              { label: "Unavailable", value: technicians.length - totalAvailable, color: "text-[#FF6B00]",  bg: "bg-[#FF6B00]/10"    },
            ].map(({ label, value, color, bg }) => (
              <div key={label} className={`${bg} border border-white/8 rounded-2xl p-3.5 text-center`}>
                <p className={`text-xl font-extrabold ${color}`}>{value}</p>
                <p className="text-[10px] text-white/30 font-semibold mt-0.5 uppercase tracking-wider">{label}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-2.5 mb-5">
            <div className="relative flex-1">
              <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20" />
              <input type="text" placeholder="Search by name, phone, specialization…" value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/8 rounded-xl pl-9 pr-9 py-2.5 text-sm text-white/60 placeholder-white/20 focus:outline-none focus:border-[#FF6B00]/40 focus:ring-1 focus:ring-[#FF6B00]/10 transition-all duration-200" />
              {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2"><X size={12} className="text-white/20 hover:text-white/50" /></button>}
            </div>
            <div className="flex bg-[#161B22] border border-white/8 rounded-xl overflow-hidden text-xs font-bold shrink-0">
              {[{ key: "all", label: "All" }, { key: "available", label: "✅ On" }, { key: "unavailable", label: "⛔ Off" }].map(({ key, label }) => (
                <button key={key} onClick={() => setAvailFilter(key)}
                  className={`px-3 py-2.5 transition-all duration-150 ${availFilter === key ? "bg-[#FF6B00] text-white" : "text-white/30 hover:bg-white/5 hover:text-white/60"}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20 text-white/20 text-sm font-medium">
              <span className="w-5 h-5 border-2 border-white/10 border-t-[#FF6B00] rounded-full animate-spin mr-2" /> Loading technicians…
            </div>
          ) : grouped.length === 0 ? (
            <div className="text-center py-20">
              <Users size={32} className="text-white/15 mx-auto mb-3" />
              <p className="text-sm font-bold text-white/30">No technicians found</p>
              <p className="text-xs text-white/20 mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="space-y-8">
              {grouped.map(([spec, techs]) => {
                const c = getColor(spec);
                return (
                  <section key={spec}>
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className={`w-2 h-2 rounded-full ${c.dot}`} />
                      <h2 className={`text-xs font-extrabold uppercase tracking-widest ${c.text}`}>{spec}</h2>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${c.bg} ${c.border} ${c.text}`}>{techs.length}</span>
                      <div className={`flex-1 h-px border-t ${c.border}`} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {techs.map((tech) => <TechCard key={tech.id} tech={tech} onEdit={setEditTech} onDelete={setDeleteTech} />)}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminTechnicians;