import { useState, useMemo } from "react";
import {
  CalendarDays, MapPin, CreditCard, Trash2, ChevronDown,
  Search, X, AlertTriangle, ClipboardList, RefreshCw,
  CheckCircle2, XCircle, UserPlus, User, Phone,
  Wrench, Zap, Hammer, Wind, Tv, Sparkles,
  Scissors, Flower2, Waves, Sofa,
} from "lucide-react";
import useBookings from "../../hooks/Admin/useBookings";
import useDeleteBooking from "../../hooks/Admin/useDeleteBooking";
import useUpdateBookingStatus from "../../hooks/Admin/useUpdateBookingStatus";
import useTechnicians from "../../hooks/Technicians/useTechnicians";
import useCreateAssignment from "../../hooks/Admin/useCreateAssignment";

// ── Status config ──────────────────────────────────────────────────────────────
const STATUS_CONFIG = {
  ASSIGNED:    { label: "Assigned",    bg: "bg-blue-400/10",   border: "border-blue-400/20",   text: "text-blue-400",   dot: "bg-blue-400",    icon: <CheckCircle2 size={10} /> },
  IN_PROGRESS: { label: "In Progress", bg: "bg-violet-400/10", border: "border-violet-400/20", text: "text-violet-400", dot: "bg-violet-400",  icon: <RefreshCw size={10} /> },
  COMPLETED:   { label: "Completed",   bg: "bg-emerald-400/10",border: "border-emerald-400/20",text: "text-emerald-400",dot: "bg-emerald-400", icon: <CheckCircle2 size={10} /> },
  CANCELLED:   { label: "Cancelled",   bg: "bg-red-400/10",    border: "border-red-400/20",    text: "text-red-400",    dot: "bg-red-400",     icon: <XCircle size={10} /> },
};

const ALL_STATUSES = Object.keys(STATUS_CONFIG);
const getStatus = (s) => STATUS_CONFIG[s] || { label: s, bg: "bg-white/5", border: "border-white/8", text: "text-white/35", dot: "bg-white/20", icon: null };

const formatDate = (dt) => {
  if (!dt) return "—";
  return new Date(dt).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true });
};

const SPEC_CONFIG = {
  "Plumbing":                 { bg: "bg-blue-400/10",   border: "border-blue-400/20",   text: "text-blue-400",   dot: "bg-blue-400",   icon: <Wrench size={13} /> },
  "AC":                       { bg: "bg-cyan-400/10",   border: "border-cyan-400/20",   text: "text-cyan-400",   dot: "bg-cyan-400",   icon: <Wind size={13} /> },
  "Electrical Repair":        { bg: "bg-amber-400/10",  border: "border-amber-400/20",  text: "text-amber-400",  dot: "bg-amber-400",  icon: <Zap size={13} /> },
  "Home Cleaning":            { bg: "bg-teal-400/10",   border: "border-teal-400/20",   text: "text-teal-400",   dot: "bg-teal-400",   icon: <Sparkles size={13} /> },
  "Electronics Installation": { bg: "bg-indigo-400/10", border: "border-indigo-400/20", text: "text-indigo-400", dot: "bg-indigo-400", icon: <Tv size={13} /> },
  "Electronics Repair":       { bg: "bg-violet-400/10", border: "border-violet-400/20", text: "text-violet-400", dot: "bg-violet-400", icon: <Hammer size={13} /> },
  "Salon Services - Men":     { bg: "bg-sky-400/10",    border: "border-sky-400/20",    text: "text-sky-400",    dot: "bg-sky-400",    icon: <Scissors size={13} /> },
  "Salon Services - Women":   { bg: "bg-pink-400/10",   border: "border-pink-400/20",   text: "text-pink-400",   dot: "bg-pink-400",   icon: <Scissors size={13} /> },
  "Spa & Massage - Men":      { bg: "bg-emerald-400/10",border: "border-emerald-400/20",text: "text-emerald-400",dot: "bg-emerald-400",icon: <Waves size={13} /> },
  "Spa & Massage - Women":    { bg: "bg-[#FF6B00]/10",  border: "border-[#FF6B00]/20",  text: "text-[#FF6B00]",  dot: "bg-[#FF6B00]",  icon: <Flower2 size={13} /> },
  "Other":                    { bg: "bg-white/5",        border: "border-white/8",        text: "text-white/35",   dot: "bg-white/20",   icon: <Sofa size={13} /> },
};
const getSpecConfig = (spec) => SPEC_CONFIG[spec] || SPEC_CONFIG["Other"];

// ── Status Badge ───────────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const s = getStatus(status);
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${s.bg} ${s.border} ${s.text}`}>
      {s.icon} {s.label}
    </span>
  );
};

// ── Delete Modal ───────────────────────────────────────────────────────────────
const DeleteModal = ({ booking, onClose, onConfirm, isPending }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
    style={{ backgroundColor: "rgba(5,5,5,0.75)", backdropFilter: "blur(4px)" }}>
    <div className="bg-[#161B22] border border-white/5 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-red-500 to-red-400" />
      <div className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
            <AlertTriangle size={18} className="text-red-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-extrabold text-white">Delete Booking?</h3>
            <p className="text-xs text-white/30 mt-0.5">This cannot be undone.</p>
          </div>
          <button onClick={onClose} className="text-white/20 hover:text-white/50 transition-colors"><X size={15} /></button>
        </div>
        <div className="bg-red-500/8 border border-red-500/15 rounded-xl p-3 mb-4 space-y-1">
          <p className="text-xs font-bold text-red-400">Booking #{booking.id}</p>
          <p className="text-[11px] text-white/30">{booking.address}</p>
          <StatusBadge status={booking.bookingStatus} />
        </div>
        <div className="flex gap-2.5">
          <button onClick={onClose} disabled={isPending}
            className="flex-1 py-2.5 rounded-xl border border-white/8 text-sm font-bold text-white/40 hover:bg-white/5 hover:text-white/60 transition-all disabled:opacity-40">
            Cancel
          </button>
          <button onClick={onConfirm} disabled={isPending}
            className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition-all disabled:opacity-60 flex items-center justify-center gap-1.5">
            {isPending ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Deleting…</> : <><Trash2 size={13} /> Delete</>}
          </button>
        </div>
      </div>
    </div>
  </div>
);

// ── Status Update Modal ────────────────────────────────────────────────────────
const StatusModal = ({ booking, onClose, onSave, isPending }) => {
  const [selected, setSelected] = useState(booking.bookingStatus);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(5,5,5,0.75)", backdropFilter: "blur(4px)" }}>
      <div className="bg-[#161B22] border border-white/5 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-[#FF6B00] to-[#FF8C35]" />
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-extrabold text-white">Update Status</h3>
              <p className="text-[11px] text-white/30 mt-0.5">Booking #{booking.id}</p>
            </div>
            <button onClick={onClose} disabled={isPending} className="text-white/20 hover:text-white/50 transition-colors"><X size={15} /></button>
          </div>
          <div className="bg-white/5 border border-white/8 rounded-xl p-3 mb-4 flex items-center justify-between">
            <span className="text-xs text-white/35 font-medium">Current status</span>
            <StatusBadge status={booking.bookingStatus} />
          </div>
          <p className="text-[10px] font-bold text-white/25 uppercase tracking-wider mb-2.5">Select new status</p>
          <div className="space-y-2 mb-5">
            {ALL_STATUSES.map((s) => {
              const cfg = getStatus(s);
              return (
                <label key={s}
                  className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-all duration-150 ${selected === s ? `${cfg.bg} ${cfg.border} shadow-sm` : "border-white/8 bg-white/3 hover:border-white/15"}`}>
                  <input type="radio" name="status" value={s} checked={selected === s} onChange={() => setSelected(s)} className="w-4 h-4 accent-[#FF6B00]" />
                  <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                  <span className={`text-sm font-bold ${selected === s ? cfg.text : "text-white/50"}`}>{cfg.label}</span>
                </label>
              );
            })}
          </div>
          <div className="flex gap-2.5">
            <button onClick={onClose} disabled={isPending}
              className="flex-1 py-2.5 rounded-xl border border-white/8 text-sm font-bold text-white/40 hover:bg-white/5 transition-all disabled:opacity-40">
              Cancel
            </button>
            <button onClick={() => onSave({ id: booking.id, status: selected })}
              disabled={isPending || selected === booking.bookingStatus}
              className="flex-1 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8C35] text-white text-sm font-bold transition-all shadow-md shadow-orange-900/30 disabled:opacity-50 flex items-center justify-center gap-1.5">
              {isPending ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving…</> : "Save Status"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Assign Technician Modal ─────────────────────────────────────────────────────
const AssignTechnicianModal = ({ booking, onClose, onAssign, isPending, technicians, isLoadingTechs }) => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedTechId, setSelectedTechId] = useState(null);
  const [openCategory, setOpenCategory] = useState(null);
  const services = booking.services || [];

  const grouped = useMemo(() => {
    const map = {};
    technicians.forEach((tech) => { const spec = tech.specialization || "Other"; if (!map[spec]) map[spec] = []; map[spec].push(tech); });
    return map;
  }, [technicians]);

  const categories = useMemo(() => Object.keys(grouped).sort((a, b) => {
    const aA = grouped[a].some((t) => t.isAvailable); const bA = grouped[b].some((t) => t.isAvailable);
    if (aA && !bA) return -1; if (!aA && bA) return 1; return a.localeCompare(b);
  }), [grouped]);

  const selectedTech = technicians.find((t) => t.id === selectedTechId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(5,5,5,0.75)", backdropFilter: "blur(4px)" }}>
      <div className="bg-[#161B22] border border-white/5 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="h-1 w-full bg-gradient-to-r from-indigo-400 via-violet-500 to-purple-500 shrink-0" />
        <div className="p-5 flex flex-col overflow-hidden gap-3">
          <div className="flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              {step === 2 && (
                <button onClick={() => { setStep(1); setSelectedTechId(null); setOpenCategory(null); }} disabled={isPending}
                  className="w-7 h-7 rounded-lg bg-white/8 hover:bg-white/12 flex items-center justify-center transition-all">
                  <ChevronDown size={14} className="text-white/40 rotate-90" />
                </button>
              )}
              <div>
                <h3 className="text-sm font-extrabold text-white">{step === 1 ? "Select Service" : "Assign Technician"}</h3>
                <p className="text-[11px] text-white/30 mt-0.5">Booking #{booking.id}</p>
              </div>
            </div>
            <button onClick={onClose} disabled={isPending} className="text-white/20 hover:text-white/50 transition-colors"><X size={15} /></button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className={`flex items-center gap-1.5 flex-1 py-1.5 px-3 rounded-lg border text-[10px] font-bold transition-all ${step === 1 ? "bg-indigo-400/10 border-indigo-400/20 text-indigo-400" : "bg-emerald-400/10 border-emerald-400/20 text-emerald-400"}`}>
              {step === 1 ? <><div className="w-4 h-4 rounded-full bg-indigo-500 text-white flex items-center justify-center text-[9px] font-extrabold">1</div> Select Service</> : <><CheckCircle2 size={12} /> Service Selected</>}
            </div>
            <div className="w-4 h-px bg-white/10 shrink-0" />
            <div className={`flex items-center gap-1.5 flex-1 py-1.5 px-3 rounded-lg border text-[10px] font-bold transition-all ${step === 2 ? "bg-indigo-400/10 border-indigo-400/20 text-indigo-400" : "bg-white/5 border-white/8 text-white/25"}`}>
              <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-extrabold ${step === 2 ? "bg-indigo-500 text-white" : "bg-white/10 text-white/25"}`}>2</div>
              Assign Tech
            </div>
          </div>

          <div className="bg-indigo-400/10 border border-indigo-400/20 rounded-xl p-3 shrink-0">
            <p className="text-xs font-bold text-indigo-400 truncate">{booking.userName || booking.user?.name || "Customer"}</p>
            <p className="text-[11px] text-indigo-300/60 line-clamp-1 mt-0.5">{booking.address}</p>
          </div>

          {step === 1 && (
            <>
              <p className="text-[10px] font-bold text-white/25 uppercase tracking-wider shrink-0 -mb-1">Booking Services ({services.length})</p>
              <div className="overflow-y-auto flex-1 space-y-2 pr-0.5">
                {services.length === 0 ? (
                  <div className="text-center py-8"><ClipboardList size={28} className="text-white/15 mx-auto mb-2" /><p className="text-xs font-bold text-white/25">No services found</p></div>
                ) : services.map((svc, i) => {
                  const alreadyAssigned = svc.technicianName;
                  return (
                    <button key={svc.id || i} onClick={() => { setSelectedService(svc); setSelectedTechId(null); setOpenCategory(null); setStep(2); }}
                      className="w-full flex items-center gap-3 p-3 border rounded-xl bg-white/3 hover:border-[#FF6B00]/20 hover:bg-[#FF6B00]/5 transition-all duration-150 text-left group border-white/8">
                      <div className="w-9 h-9 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center shrink-0">
                        <Wrench size={14} className="text-[#FF6B00]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white/60 truncate group-hover:text-[#FF6B00] transition-colors">{svc.name || svc.serviceName}</p>
                        {svc.price && <p className="text-[10px] text-white/30 mt-0.5 font-semibold">₹{svc.price}</p>}
                        {alreadyAssigned && (
                          <div className="flex items-center gap-1 mt-1">
                            <div className="w-3 h-3 rounded-full bg-emerald-400 flex items-center justify-center shrink-0"><CheckCircle2 size={8} className="text-white" /></div>
                            <span className="text-[10px] text-emerald-400 font-bold truncate">{svc.technicianName}</span>
                          </div>
                        )}
                      </div>
                      <ChevronDown size={13} className="text-white/20 group-hover:text-[#FF6B00] -rotate-90 shrink-0 transition-colors" />
                    </button>
                  );
                })}
              </div>
              <div className="pt-3 border-t border-dashed border-white/8 shrink-0">
                <button onClick={onClose} className="w-full py-2.5 rounded-xl border border-white/8 text-sm font-bold text-white/40 hover:bg-white/5 transition-all">Cancel</button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              {selectedService && (
                <div className="flex items-center gap-2 bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-xl px-3 py-2 shrink-0">
                  <Wrench size={11} className="text-[#FF6B00] s
                  hrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-[#FF6B00] truncate">{selectedService.name || selectedService.serviceName}</p>
                    {selectedService.price && <p className="text-[10px] text-[#FF6B00]/60">₹{selectedService.price}</p>}
                  </div>
                </div>
              )}
              {selectedTech && (
                <div className="flex items-center gap-2 bg-violet-400/10 border border-violet-400/20 rounded-xl px-3 py-2 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-violet-400 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-violet-400 truncate">{selectedTech.name}</p>
                    <p className="text-[10px] text-violet-300/60 truncate">{selectedTech.specialization} · {selectedTech.phone}</p>
                  </div>
                  <button onClick={() => setSelectedTechId(null)} className="text-violet-300/50 hover:text-violet-400 shrink-0"><X size={11} /></button>
                </div>
              )}

              <p className="text-[10px] font-bold text-white/25 uppercase tracking-wider shrink-0 -mb-1">Select by Category</p>
              <div className="overflow-y-auto flex-1 space-y-1.5 pr-0.5">
                {isLoadingTechs ? (
                  [1, 2, 3, 4].map((i) => <div key={i} className="h-11 bg-white/5 rounded-xl animate-pulse" />)
                ) : categories.length === 0 ? (
                  <div className="text-center py-8"><User size={28} className="text-white/15 mx-auto mb-2" /><p className="text-xs font-bold text-white/25">No technician available</p></div>
                ) : categories.map((category) => {
                  const cfg = getSpecConfig(category);
                  const techList = grouped[category];
                  const isOpen = openCategory === category;
                  const availableCount = techList.filter((t) => t.isAvailable).length;
                  return (
                    <div key={category} className={`border rounded-xl overflow-hidden transition-all duration-200 ${isOpen ? `${cfg.border} shadow-sm` : "border-white/8"}`}>
                      <button onClick={() => setOpenCategory(isOpen ? null : category)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 transition-all duration-150 ${isOpen ? cfg.bg : "bg-transparent hover:bg-white/4"}`}>
                        <span className={`shrink-0 ${cfg.text}`}>{cfg.icon}</span>
                        <span className={`text-xs font-bold flex-1 text-left truncate ${isOpen ? cfg.text : "text-white/50"}`}>{category}</span>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border shrink-0 ${isOpen ? `${cfg.bg} ${cfg.border} ${cfg.text}` : "bg-white/5 border-white/8 text-white/30"}`}>
                          {availableCount}/{techList.length}
                        </span>
                        <ChevronDown size={13} className={`transition-transform duration-200 shrink-0 ${isOpen ? `${cfg.text} rotate-180` : "text-white/25"}`} />
                      </button>
                      {isOpen && (
                        <div className={`border-t ${cfg.border} divide-y ${cfg.border}`}>
                          {techList.map((tech) => {
                            const isSelected = selectedTechId === tech.id;
                            return (
                              <label key={tech.id} className={`flex items-center gap-2.5 px-3 py-2.5 transition-all duration-150 ${!tech.isAvailable ? "opacity-40 cursor-not-allowed" : isSelected ? `cursor-pointer ${cfg.bg}` : "cursor-pointer hover:bg-white/4"}`}>
                                <input type="radio" name="technician" value={tech.id} checked={isSelected} disabled={!tech.isAvailable}
                                  onChange={() => tech.isAvailable && setSelectedTechId(tech.id)} className="w-3.5 h-3.5 accent-indigo-500 shrink-0" />
                                <div className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 ${isSelected ? `${cfg.bg} ${cfg.border}` : "bg-white/5 border-white/10"}`}>
                                  <span className={`text-[10px] font-extrabold ${isSelected ? cfg.text : "text-white/35"}`}>{tech.name.charAt(0).toUpperCase()}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className={`text-xs font-bold truncate ${isSelected ? cfg.text : "text-white/60"}`}>{tech.name}</p>
                                  <p className="text-[10px] text-white/25 truncate">{tech.phone}</p>
                                </div>
                                {tech.isAvailable ? (isSelected && <CheckCircle2 size={13} className={`${cfg.text} shrink-0`} />) : (
                                  <span className="text-[9px] font-bold text-white/25 bg-white/5 border border-white/8 px-1.5 py-0.5 rounded-full shrink-0">Busy</span>
                                )}
                              </label>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-2.5 pt-3 border-t border-dashed border-white/8 shrink-0">
                <button onClick={() => { setStep(1); setSelectedTechId(null); setOpenCategory(null); }} disabled={isPending}
                  className="flex-1 py-2.5 rounded-xl border border-white/8 text-sm font-bold text-white/40 hover:bg-white/5 transition-all disabled:opacity-40">Back</button>
                <button onClick={() => onAssign({ bookingId: booking.id, serviceId: selectedService?.id, technicianId: selectedTechId })}
                  disabled={isPending || !selectedTechId}
                  className="flex-1 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-bold transition-all shadow-md shadow-indigo-900/30 disabled:opacity-50 flex items-center justify-center gap-1.5">
                  {isPending ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Assigning…</> : <><UserPlus size={13} /> Assign</>}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ── Booking Card ───────────────────────────────────────────────────────────────
const BookingCard = ({ booking, onStatusClick, onDeleteClick, onAssignClick }) => {
  const [expanded, setExpanded] = useState(false);
  const s = getStatus(booking.bookingStatus);
  const services = booking.services || [];
  console.log(booking)

  return (
    <div className="bg-[#161B22] border border-white/5 rounded-2xl shadow-sm hover:shadow-md hover:border-white/10 transition-all duration-200 overflow-hidden">
      <div className={`h-1 w-full ${s.dot}`} />
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center shrink-0 text-[11px] font-extrabold text-[#FF6B00]">
            #{booking.id}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-extrabold text-white/80 truncate leading-tight">{booking.userName || booking.user?.name || "Customer"}</p>
            <p className="text-[11px] text-white/25 mt-0.5 flex items-center gap-1">
              <CalendarDays size={10} className="text-[#FF6B00]/40" /> {formatDate(booking.bookingDate)}
            </p>
          </div>
          <StatusBadge status={booking.bookingStatus} />
        </div>

        <div className="flex items-start gap-1.5 mt-3">
          <MapPin size={11} className="text-[#FF6B00]/40 shrink-0 mt-0.5" />
          <p className="text-xs text-white/35 leading-relaxed line-clamp-2">{booking.address}</p>
        </div>

        <div className="flex items-center gap-3 mt-3 flex-wrap">
          {booking.paymentMethod && (
            <span className="flex items-center gap-1 text-[11px] text-white/30 font-medium">
              <CreditCard size={10} className="text-[#FF6B00]/40" /> {booking.paymentMethod}
            </span>
          )}
          {services.length > 0 && <span className="text-[11px] text-white/25 font-medium">{services.length} service{services.length > 1 ? "s" : ""}</span>}
        </div>

        {services.length > 0 && (
          <>
            <button onClick={() => setExpanded(!expanded)} className="flex items-center gap-1 mt-3 text-[11px] text-[#FF6B00] font-bold hover:text-[#FF8C35] transition-colors">
              <ChevronDown size={12} className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
              {expanded ? "Hide" : "View"} Services
            </button>
            {expanded && (
              <div className="mt-2 space-y-2">
                {services.map((svc, i) => (
                  <div key={svc.id || i} className="bg-white/4 border border-white/8 rounded-xl px-3 py-2.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white/60 truncate">{svc.name || svc.serviceName}</span>
                      {svc.price && <span className="text-xs font-extrabold text-[#FF6B00] shrink-0">₹{svc.price}</span>}
                    </div>
                    {svc.technicianName ? (
                      <div className="flex items-center gap-2 pt-1.5 border-t border-white/5 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded-full bg-[#FF6B00]/15 border border-[#FF6B00]/25 flex items-center justify-center shrink-0">
                            <span className="text-[9px] font-extrabold text-[#FF6B00]">{svc.technicianName.charAt(0).toUpperCase()}</span>
                          </div>
                          <span className="text-[11px] font-bold text-[#FF6B00] truncate">{svc.technicianName}</span>
                        </div>
                        {svc.technicianPhone && (
                          <a href={"tel:" + svc.technicianPhone} className="flex items-center gap-1 text-[10px] font-semibold text-white/25 hover:text-[#FF6B00] transition-colors bg-white/5 border border-white/8 px-2 py-0.5 rounded-full">
                            <Phone size={9} className="shrink-0" /> {svc.technicianPhone}
                          </a>
                        )}
                        <span className="ml-auto flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full shrink-0">
                          <CheckCircle2 size={9} /> Assigned
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 pt-1.5 border-t border-white/5">
                        <User size={10} className="text-white/15 shrink-0" />
                        <span className="text-[10px] text-white/20 italic">Not assigned yet</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <div className="flex gap-2 mt-4 pt-3 border-t border-dashed border-white/8">
          <button onClick={() => onAssignClick(booking)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-indigo-400/20 bg-indigo-400/10 text-xs font-bold text-indigo-400 hover:bg-indigo-400/15 transition-all duration-200">
            <UserPlus size={11} /> Assign
          </button>
          <button onClick={() => onStatusClick(booking)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-[#FF6B00]/20 bg-[#FF6B00]/10 text-xs font-bold text-[#FF6B00] hover:bg-[#FF6B00]/15 transition-all duration-200">
            <RefreshCw size={11} /> Status
          </button>
          <button onClick={() => onDeleteClick(booking)}
            className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/15 flex items-center justify-center text-red-400 hover:bg-red-500/15 transition-all duration-200 shrink-0">
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Main Page ──────────────────────────────────────────────────────────────────
const AdminBookings = () => {
  const { bookings, isLoading } = useBookings();
  const { deleteBooking, isPending: isDeleting } = useDeleteBooking();
  const { updateBookingStatus, isPending: isUpdating } = useUpdateBookingStatus();
  const { technicians, isLoading: isLoadingTechs } = useTechnicians();
  const { mutate: createAssignment, isPending: isAssigning } = useCreateAssignment();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [deletingBooking, setDeletingBooking] = useState(null);
  const [updatingBooking, setUpdatingBooking] = useState(null);
  const [assigningBooking, setAssigningBooking] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchSearch = !q || String(b.id).includes(q) || (b.address || "").toLowerCase().includes(q) || (b.userName || b.user?.name || "").toLowerCase().includes(q) || (b.paymentMethod || "").toLowerCase().includes(q);
      const matchStatus = statusFilter === "ALL" || b.bookingStatus === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [bookings, search, statusFilter]);

  const stats = useMemo(() => {
    const counts = { ASSIGNED: 0, IN_PROGRESS: 0, COMPLETED: 0, CANCELLED: 0 };
    bookings.forEach((b) => { if (counts[b.bookingStatus] !== undefined) counts[b.bookingStatus]++; });
    return counts;
  }, [bookings]);

  return (
    <>
      {deletingBooking && <DeleteModal booking={deletingBooking} onClose={() => !isDeleting && setDeletingBooking(null)} onConfirm={() => deleteBooking(deletingBooking.id, { onSuccess: () => setDeletingBooking(null) })} isPending={isDeleting} />}
      {updatingBooking && <StatusModal booking={updatingBooking} onClose={() => !isUpdating && setUpdatingBooking(null)} onSave={({ id, status }) => updateBookingStatus({ id, status }, { onSuccess: () => setUpdatingBooking(null) })} isPending={isUpdating} />}
      {assigningBooking && <AssignTechnicianModal booking={assigningBooking} onClose={() => !isAssigning && setAssigningBooking(null)} onAssign={({ bookingId, serviceId, technicianId }) => createAssignment({ bookingId, serviceId, technicianId }, { onSuccess: () => setAssigningBooking(null) })} isPending={isAssigning} technicians={technicians} isLoadingTechs={isLoadingTechs} />}

      <div className="min-h-screen bg-[#0D1117] p-4 sm:p-6 pb-16">
        <div className="max-w-6xl mx-auto">

          <div className="mb-6">
            <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1">Admin</p>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">All Bookings</h1>
            <p className="text-xs text-white/30 mt-1">{bookings.length} total bookings</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
            {ALL_STATUSES.map((s) => {
              const cfg = getStatus(s);
              return (
                <button key={s} onClick={() => setStatusFilter(statusFilter === s ? "ALL" : s)}
                  className={`rounded-2xl p-3 text-center border transition-all duration-200 ${statusFilter === s ? `${cfg.bg} ${cfg.border} shadow-sm` : "bg-[#161B22] border-white/5 hover:border-white/10"}`}>
                  <p className={`text-lg font-extrabold ${statusFilter === s ? cfg.text : "text-white/70"}`}>{stats[s] || 0}</p>
                  <p className={`text-[9px] font-bold uppercase tracking-wider mt-0.5 ${statusFilter === s ? cfg.text : "text-white/30"}`}>{cfg.label}</p>
                </button>
              );
            })}
          </div>

          <div className="flex gap-2.5 mb-5">
            <div className="relative flex-1">
              <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20" />
              <input type="text" placeholder="Search by ID, customer, address, payment…" value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/8 rounded-xl pl-9 pr-9 py-2.5 text-sm text-white/60 placeholder-white/20 focus:outline-none focus:border-[#FF6B00]/40 focus:ring-1 focus:ring-[#FF6B00]/10 transition-all duration-200" />
              {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2"><X size={12} className="text-white/20 hover:text-white/50" /></button>}
            </div>
            {statusFilter !== "ALL" && (
              <button onClick={() => setStatusFilter("ALL")} className="flex items-center gap-1.5 px-3.5 py-2.5 bg-white/5 border border-white/8 rounded-xl text-xs font-bold text-white/35 hover:bg-white/8 transition-all shrink-0">
                <X size={11} /> Clear Filter
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-24 text-white/20 text-sm font-medium">
              <span className="w-5 h-5 border-2 border-white/10 border-t-[#FF6B00] rounded-full animate-spin mr-2" /> Loading bookings…
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <ClipboardList size={36} className="text-white/15 mx-auto mb-3" />
              <p className="text-sm font-bold text-white/30">No bookings found</p>
              <p className="text-xs text-white/20 mt-1">Try adjusting your search or filter</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.map((booking) => (
                <BookingCard key={booking.id} booking={booking} onStatusClick={setUpdatingBooking} onDeleteClick={setDeletingBooking} onAssignClick={setAssigningBooking} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminBookings;