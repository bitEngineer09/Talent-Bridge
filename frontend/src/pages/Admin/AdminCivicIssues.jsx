import { useState, useMemo } from "react";
import {
    Search, X, Trash2, AlertTriangle, MapPin,
    Clock, CheckCircle2, RefreshCw, XCircle, ChevronLeft,
    ChevronRight, ImageOff, ClipboardList, Eye, UserPlus, User,
    Wrench, Zap, Hammer, Wind, Tv, Sparkles,
    Scissors, Flower2, Waves, Sofa, Phone,
} from "lucide-react";
import useCivicIssues from "../../hooks/CivicIssue/useCivicIssues";
import useDeleteCivicIssue from "../../hooks/CivicIssue/useDeleteCivicIssue";
import useUpdateIssueStatus from "../../hooks/CivicIssue/useUpdateIssueStatus";
import useTechnicians from "../../hooks/Technicians/useTechnicians";
import useCreateAssignment from "../../hooks/CivicIssue/Assignments/useCreateAssignment";

const STATUS_CONFIG = {
    PENDING:     { label: "Pending",     bg: "bg-amber-400/10",  border: "border-amber-400/20",  text: "text-amber-400",  dot: "bg-amber-400",  icon: <Clock size={10} /> },
    IN_PROGRESS: { label: "In Progress", bg: "bg-blue-400/10",   border: "border-blue-400/20",   text: "text-blue-400",   dot: "bg-blue-400",   icon: <RefreshCw size={10} /> },
    RESOLVED:    { label: "Resolved",    bg: "bg-emerald-400/10",border: "border-emerald-400/20",text: "text-emerald-400",dot: "bg-emerald-400",icon: <CheckCircle2 size={10} /> },
    REJECTED:    { label: "Rejected",    bg: "bg-red-400/10",    border: "border-red-400/20",    text: "text-red-400",    dot: "bg-red-400",    icon: <XCircle size={10} /> },
};
const ALL_STATUSES = Object.keys(STATUS_CONFIG);
const getStatus = (s) => STATUS_CONFIG[s] || { label: s || "Unknown", bg: "bg-white/5", border: "border-white/8", text: "text-white/35", dot: "bg-white/20", icon: null };
const formatDate = (dt) => { if (!dt) return "—"; return new Date(dt).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true }); };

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

const StatusBadge = ({ status }) => {
    const s = getStatus(status);
    return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${s.bg} ${s.border} ${s.text}`}>{s.icon} {s.label}</span>;
};

const ImageViewerModal = ({ images, startIndex = 0, onClose }) => {
    const [current, setCurrent] = useState(startIndex);
    const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
    const next = () => setCurrent((c) => (c + 1) % images.length);
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(5,5,5,0.9)", backdropFilter: "blur(6px)" }} onClick={onClose}>
            <div className="relative max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute -top-10 right-0 text-white/40 hover:text-white transition-colors"><X size={20} /></button>
                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                    <img src={images[current]} alt={`issue-${current}`} className="w-full max-h-[70vh] object-contain" />
                </div>
                <p className="text-center text-white/30 text-xs font-medium mt-3">{current + 1} / {images.length}</p>
                {images.length > 1 && (
                    <>
                        <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"><ChevronLeft size={16} /></button>
                        <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"><ChevronRight size={16} /></button>
                    </>
                )}
                {images.length > 1 && (
                    <div className="flex justify-center gap-2 mt-3 flex-wrap">
                        {images.map((img, i) => (
                            <button key={i} onClick={() => setCurrent(i)} className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${i === current ? "border-[#FF6B00] scale-110" : "border-white/10 opacity-50 hover:opacity-100"}`}>
                                <img src={img} alt="" className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const DeleteModal = ({ issue, onClose, onConfirm, isPending }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(5,5,5,0.75)", backdropFilter: "blur(4px)" }}>
        <div className="bg-[#161B22] border border-white/5 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden">
            <div className="h-1 w-full bg-gradient-to-r from-red-500 to-red-400" />
            <div className="p-5">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0"><AlertTriangle size={18} className="text-red-400" /></div>
                    <div className="flex-1"><h3 className="text-sm font-extrabold text-white">Delete Issue?</h3><p className="text-xs text-white/30 mt-0.5">This action cannot be undone.</p></div>
                    <button onClick={onClose} className="text-white/20 hover:text-white/50 transition-colors"><X size={15} /></button>
                </div>
                <div className="bg-red-500/8 border border-red-500/15 rounded-xl p-3 mb-4 space-y-1.5">
                    <p className="text-xs font-bold text-red-400 truncate">{issue.title}</p>
                    <p className="text-[11px] text-white/30 truncate">{issue.location}</p>
                    <StatusBadge status={issue.status} />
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

const StatusModal = ({ issue, onClose, onSave, isPending }) => {
    const [selected, setSelected] = useState(issue.status);
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(5,5,5,0.75)", backdropFilter: "blur(4px)" }}>
            <div className="bg-[#161B22] border border-white/5 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden">
                <div className="h-1 w-full bg-gradient-to-r from-[#FF6B00] to-[#FF8C35]" />
                <div className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div><h3 className="text-sm font-extrabold text-white">Update Status</h3><p className="text-[11px] text-white/30 mt-0.5 truncate max-w-[200px]">{issue.title}</p></div>
                        <button onClick={onClose} disabled={isPending} className="text-white/20 hover:text-white/50 transition-colors"><X size={15} /></button>
                    </div>
                    <div className="bg-white/5 border border-white/8 rounded-xl p-3 mb-4 flex items-center justify-between">
                        <span className="text-xs text-white/35 font-medium">Current</span><StatusBadge status={issue.status} />
                    </div>
                    <p className="text-[10px] font-bold text-white/25 uppercase tracking-wider mb-2.5">Select new status</p>
                    <div className="space-y-2 mb-5">
                        {ALL_STATUSES.map((s) => {
                            const cfg = getStatus(s);
                            return (
                                <label key={s} className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-all duration-150 ${selected === s ? `${cfg.bg} ${cfg.border} shadow-sm` : "border-white/8 hover:border-white/15"}`}>
                                    <input type="radio" name="status" value={s} checked={selected === s} onChange={() => setSelected(s)} className="w-4 h-4 accent-[#FF6B00]" />
                                    <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                                    <span className={`text-sm font-bold ${selected === s ? cfg.text : "text-white/50"}`}>{cfg.label}</span>
                                </label>
                            );
                        })}
                    </div>
                    <div className="flex gap-2.5">
                        <button onClick={onClose} disabled={isPending} className="flex-1 py-2.5 rounded-xl border border-white/8 text-sm font-bold text-white/40 hover:bg-white/5 transition-all disabled:opacity-40">Cancel</button>
                        <button onClick={() => onSave({ id: issue.id, data: { status: selected } })} disabled={isPending || selected === issue.status}
                            className="flex-1 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8C35] text-white text-sm font-bold transition-all shadow-md shadow-orange-900/30 disabled:opacity-50 flex items-center justify-center gap-1.5">
                            {isPending ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving…</> : "Save Status"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AssignTechnicianModal = ({ issue, onClose, onAssign, isPending, technicians, isLoadingTechs }) => {
    const [selectedTechId, setSelectedTechId] = useState(null);
    const [openCategory, setOpenCategory] = useState(null);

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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(5,5,5,0.75)", backdropFilter: "blur(4px)" }}>
            <div className="bg-[#161B22] border border-white/5 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="h-1 w-full bg-gradient-to-r from-indigo-400 via-violet-500 to-purple-500 shrink-0" />
                <div className="p-5 flex flex-col overflow-hidden gap-3">
                    <div className="flex items-center justify-between shrink-0">
                        <div><h3 className="text-sm font-extrabold text-white">Assign Technician</h3><p className="text-[11px] text-white/30 mt-0.5 truncate max-w-[220px]">{issue.title}</p></div>
                        <button onClick={onClose} disabled={isPending} className="text-white/20 hover:text-white/50 transition-colors"><X size={15} /></button>
                    </div>
                    <div className="bg-indigo-400/10 border border-indigo-400/20 rounded-xl p-3 shrink-0">
                        <div className="flex items-start gap-1.5"><MapPin size={11} className="text-indigo-300/60 shrink-0 mt-0.5" /><p className="text-[11px] text-indigo-300/70 line-clamp-1">{issue.location}</p></div>
                        <div className="mt-1.5"><StatusBadge status={issue.status} /></div>
                    </div>
                    {selectedTech && (
                        <div className="flex items-center gap-2 bg-violet-400/10 border border-violet-400/20 rounded-xl px-3 py-2 shrink-0">
                            <div className="w-2 h-2 rounded-full bg-violet-400 shrink-0" />
                            <div className="flex-1 min-w-0"><p className="text-[11px] font-bold text-violet-400 truncate">{selectedTech.name}</p><p className="text-[10px] text-violet-300/60 truncate">{selectedTech.specialization} · {selectedTech.phone}</p></div>
                            <button onClick={() => setSelectedTechId(null)} className="text-violet-300/40 hover:text-violet-400 shrink-0"><X size={11} /></button>
                        </div>
                    )}
                    <p className="text-[10px] font-bold text-white/25 uppercase tracking-wider shrink-0 -mb-1">Select by Category</p>
                    <div className="overflow-y-auto flex-1 space-y-1.5 pr-0.5">
                        {isLoadingTechs ? [1,2,3,4].map((i) => <div key={i} className="h-11 bg-white/5 rounded-xl animate-pulse" />) :
                        categories.length === 0 ? (<div className="text-center py-8"><User size={28} className="text-white/15 mx-auto mb-2" /><p className="text-xs font-bold text-white/25">No technician available</p></div>) :
                        categories.map((category) => {
                            const cfg = getSpecConfig(category);
                            const techList = grouped[category];
                            const isOpen = openCategory === category;
                            const availableCount = techList.filter((t) => t.isAvailable).length;
                            return (
                                <div key={category} className={`border rounded-xl overflow-hidden transition-all duration-200 ${isOpen ? `${cfg.border} shadow-sm` : "border-white/8"}`}>
                                    <button onClick={() => setOpenCategory(isOpen ? null : category)} className={`w-full flex items-center gap-2.5 px-3 py-2.5 transition-all ${isOpen ? cfg.bg : "bg-transparent hover:bg-white/4"}`}>
                                        <span className={`shrink-0 ${cfg.text}`}>{cfg.icon}</span>
                                        <span className={`text-xs font-bold flex-1 text-left truncate ${isOpen ? cfg.text : "text-white/50"}`}>{category}</span>
                                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border shrink-0 ${isOpen ? `${cfg.bg} ${cfg.border} ${cfg.text}` : "bg-white/5 border-white/8 text-white/30"}`}>{availableCount}/{techList.length}</span>
                                        <ChevronRight size={13} className={`transition-transform duration-200 shrink-0 ${isOpen ? `${cfg.text} rotate-90` : "text-white/25"}`} />
                                    </button>
                                    {isOpen && (
                                        <div className={`border-t ${cfg.border} divide-y ${cfg.border}`}>
                                            {techList.map((tech) => {
                                                const isSelected = selectedTechId === tech.id;
                                                return (
                                                    <label key={tech.id} className={`flex items-center gap-2.5 px-3 py-2.5 transition-all ${!tech.isAvailable ? "opacity-40 cursor-not-allowed" : isSelected ? `cursor-pointer ${cfg.bg}` : "cursor-pointer hover:bg-white/4"}`}>
                                                        <input type="radio" name="technician" value={tech.id} checked={isSelected} disabled={!tech.isAvailable} onChange={() => tech.isAvailable && setSelectedTechId(tech.id)} className="w-3.5 h-3.5 accent-indigo-500 shrink-0" />
                                                        <div className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 ${isSelected ? `${cfg.bg} ${cfg.border}` : "bg-white/5 border-white/10"}`}>
                                                            <span className={`text-[10px] font-extrabold ${isSelected ? cfg.text : "text-white/35"}`}>{tech.name.charAt(0).toUpperCase()}</span>
                                                        </div>
                                                        <div className="flex-1 min-w-0"><p className={`text-xs font-bold truncate ${isSelected ? cfg.text : "text-white/60"}`}>{tech.name}</p><p className="text-[10px] text-white/25 truncate">{tech.phone}</p></div>
                                                        {tech.isAvailable ? (isSelected && <CheckCircle2 size={13} className={`${cfg.text} shrink-0`} />) : <span className="text-[9px] font-bold text-white/20 bg-white/5 border border-white/8 px-1.5 py-0.5 rounded-full shrink-0">Busy</span>}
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
                        <button onClick={onClose} disabled={isPending} className="flex-1 py-2.5 rounded-xl border border-white/8 text-sm font-bold text-white/40 hover:bg-white/5 transition-all disabled:opacity-40">Cancel</button>
                        <button onClick={() => onAssign({ issueId: issue.id, technicianId: selectedTechId })} disabled={isPending || !selectedTechId}
                            className="flex-1 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-bold transition-all shadow-md shadow-indigo-900/30 disabled:opacity-50 flex items-center justify-center gap-1.5">
                            {isPending ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Assigning…</> : <><UserPlus size={13} /> Assign</>}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const IssueCard = ({ issue, onStatusClick, onDeleteClick, onAssignClick }) => {
    const [viewerOpen, setViewerOpen] = useState(false);
    const [viewerIndex, setViewerIndex] = useState(0);
    const s = getStatus(issue.status);
    const images = issue.images || issue.imageUrls || [];

    return (
        <>
            {viewerOpen && <ImageViewerModal images={images} startIndex={viewerIndex} onClose={() => setViewerOpen(false)} />}
            <div className="bg-[#161B22] border border-white/5 rounded-2xl shadow-sm hover:shadow-md hover:border-white/10 transition-all duration-200 overflow-hidden flex flex-col">
                <div className={`h-1 w-full ${s.dot}`} />
                {images.length > 0 ? (
                    <div className={`grid gap-1 p-3 pb-0 ${images.length === 1 ? "grid-cols-1" : "grid-cols-3"}`}>
                        {images.slice(0, 3).map((img, i) => (
                            <div key={i} className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group" onClick={() => { setViewerIndex(i); setViewerOpen(true); }}>
                                <img src={img} alt={`issue-img-${i}`} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-200 flex items-center justify-center">
                                    <Eye size={16} className="text-white opacity-0 group-hover:opacity-100 transition-all duration-200" />
                                </div>
                                {i === 2 && images.length > 3 && <div className="absolute inset-0 bg-black/60 flex items-center justify-center"><span className="text-white text-sm font-extrabold">+{images.length - 3}</span></div>}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="mx-3 mt-3 aspect-video rounded-xl bg-white/4 border border-white/8 flex flex-col items-center justify-center gap-1.5">
                        <ImageOff size={20} className="text-white/15" /><p className="text-[10px] text-white/20 font-medium">No images</p>
                    </div>
                )}
                <div className="p-4 flex flex-col gap-3 flex-1">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-extrabold text-white/80 leading-tight truncate">{issue.title}</p>
                            <p className="text-[11px] text-white/25 mt-0.5">{formatDate(issue.createdAt)}</p>
                        </div>
                        <StatusBadge status={issue.status} />
                    </div>
                    {issue.description && <p className="text-xs text-white/35 leading-relaxed line-clamp-2">{issue.description}</p>}
                    <div className="flex items-start gap-1.5">
                        <MapPin size={11} className="text-[#FF6B00]/40 shrink-0 mt-0.5" />
                        <p className="text-xs text-white/35 leading-relaxed line-clamp-2">{issue.location}</p>
                    </div>
                    {issue.technicianName && (
                        <div className="flex items-center gap-2 bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-xl px-3 py-2 flex-wrap">
                            <div className="flex items-center gap-1.5">
                                <div className="w-6 h-6 rounded-full bg-[#FF6B00]/20 border border-[#FF6B00]/30 flex items-center justify-center shrink-0">
                                    <span className="text-[9px] font-extrabold text-[#FF6B00]">{issue.technicianName.charAt(0).toUpperCase()}</span>
                                </div>
                                <span className="text-[11px] font-bold text-[#FF6B00] truncate">{issue.technicianName}</span>
                            </div>
                            {issue.technicianPhone && (
                                <a href={"tel:" + issue.technicianPhone} onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 text-[10px] font-semibold text-white/25 hover:text-[#FF6B00] transition-colors bg-white/5 border border-white/8 px-2 py-0.5 rounded-full">
                                    <Phone size={9} className="shrink-0" /> {issue.technicianPhone}
                                </a>
                            )}
                            <span className="ml-auto flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full shrink-0">
                                <CheckCircle2 size={9} /> Assigned
                            </span>
                        </div>
                    )}
                    {(issue.userName || issue.user?.name) && <p className="text-[11px] text-white/20 font-medium">By <span className="text-white/40 font-semibold">{issue.userName || issue.user?.name}</span></p>}
                    <div className="flex gap-2 pt-2 border-t border-dashed border-white/8 mt-auto">
                        <button onClick={() => onAssignClick(issue)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-indigo-400/20 bg-indigo-400/10 text-xs font-bold text-indigo-400 hover:bg-indigo-400/15 transition-all duration-200">
                            <UserPlus size={11} /> Assign
                        </button>
                        <button onClick={() => onStatusClick(issue)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-[#FF6B00]/20 bg-[#FF6B00]/10 text-xs font-bold text-[#FF6B00] hover:bg-[#FF6B00]/15 transition-all duration-200">
                            <RefreshCw size={11} /> Status
                        </button>
                        <button onClick={() => onDeleteClick(issue)} className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/15 flex items-center justify-center text-red-400 hover:bg-red-500/15 transition-all duration-200 shrink-0">
                            <Trash2 size={13} />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

const AdminCivicIssues = () => {
    const { civicIssues = [], isLoading } = useCivicIssues();
    const { mutate: deleteIssue, isPending: isDeleting } = useDeleteCivicIssue();
    const { mutate: updateIssue, isPending: isUpdating } = useUpdateIssueStatus();
    const { technicians, isLoading: isLoadingTechs } = useTechnicians();
    const { mutate: createAssignment, isPending: isAssigning } = useCreateAssignment();

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [deletingIssue, setDeletingIssue] = useState(null);
    const [updatingIssue, setUpdatingIssue] = useState(null);
    const [assigningIssue, setAssigningIssue] = useState(null);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return civicIssues.filter((issue) => {
            const matchSearch = !q || (issue.title || "").toLowerCase().includes(q) || (issue.location || "").toLowerCase().includes(q) || (issue.description || "").toLowerCase().includes(q) || (issue.userName || issue.user?.name || "").toLowerCase().includes(q);
            const matchStatus = statusFilter === "ALL" || issue.status === statusFilter;
            return matchSearch && matchStatus;
        });
    }, [civicIssues, search, statusFilter]);

    const stats = useMemo(() => {
        const counts = { PENDING: 0, IN_PROGRESS: 0, RESOLVED: 0, REJECTED: 0 };
        civicIssues.forEach((i) => { if (counts[i.status] !== undefined) counts[i.status]++; });
        return counts;
    }, [civicIssues]);

    return (
        <>
            {deletingIssue && <DeleteModal issue={deletingIssue} onClose={() => !isDeleting && setDeletingIssue(null)} onConfirm={() => deleteIssue(deletingIssue.id, { onSuccess: () => setDeletingIssue(null) })} isPending={isDeleting} />}
            {updatingIssue && <StatusModal issue={updatingIssue} onClose={() => !isUpdating && setUpdatingIssue(null)} onSave={({ id, data }) => updateIssue({ id, status: data.status }, { onSuccess: () => setUpdatingIssue(null) })} isPending={isUpdating} />}
            {assigningIssue && <AssignTechnicianModal issue={assigningIssue} onClose={() => !isAssigning && setAssigningIssue(null)} onAssign={({ issueId, technicianId }) => createAssignment({ civicIssueId: issueId, technicianId }, { onSuccess: () => setAssigningIssue(null) })} isPending={isAssigning} technicians={technicians} isLoadingTechs={isLoadingTechs} />}

            <div className="min-h-screen bg-[#0D1117] p-4 sm:p-6 pb-16">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-6">
                        <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1">Admin</p>
                        <h1 className="text-2xl font-extrabold text-white tracking-tight">Civic Issues</h1>
                        <p className="text-xs text-white/30 mt-1">{civicIssues.length} total reports</p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
                        {ALL_STATUSES.map((s) => {
                            const cfg = getStatus(s);
                            const active = statusFilter === s;
                            return (
                                <button key={s} onClick={() => setStatusFilter(active ? "ALL" : s)}
                                    className={`rounded-2xl p-3.5 text-center border transition-all duration-200 ${active ? `${cfg.bg} ${cfg.border} shadow-sm` : "bg-[#161B22] border-white/5 hover:border-white/10"}`}>
                                    <p className={`text-xl font-extrabold ${active ? cfg.text : "text-white/70"}`}>{stats[s] || 0}</p>
                                    <p className={`text-[9px] font-bold uppercase tracking-wider mt-0.5 ${active ? cfg.text : "text-white/30"}`}>{cfg.label}</p>
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex gap-2.5 mb-5">
                        <div className="relative flex-1">
                            <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20" />
                            <input type="text" placeholder="Search by title, location, reporter…" value={search} onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-white/5 border border-white/8 rounded-xl pl-9 pr-9 py-2.5 text-sm text-white/60 placeholder-white/20 focus:outline-none focus:border-[#FF6B00]/40 focus:ring-1 focus:ring-[#FF6B00]/10 transition-all duration-200" />
                            {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2"><X size={12} className="text-white/20 hover:text-white/50" /></button>}
                        </div>
                        {statusFilter !== "ALL" && (
                            <button onClick={() => setStatusFilter("ALL")} className="flex items-center gap-1.5 px-3.5 py-2.5 bg-white/5 border border-white/8 rounded-xl text-xs font-bold text-white/35 hover:bg-white/8 transition-all shrink-0">
                                <X size={11} /> Clear
                            </button>
                        )}
                    </div>

                    {isLoading ? (
                        <div className="flex items-center justify-center py-24 text-white/20 text-sm font-medium">
                            <span className="w-5 h-5 border-2 border-white/10 border-t-[#FF6B00] rounded-full animate-spin mr-2" /> Loading issues…
                        </div>
                    ) : filtered.length === 0 ? (
                        <div className="text-center py-24">
                            <ClipboardList size={36} className="text-white/15 mx-auto mb-3" />
                            <p className="text-sm font-bold text-white/30">No issues found</p>
                            <p className="text-xs text-white/20 mt-1">Try adjusting your search or filter</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filtered.map((issue) => (
                                <IssueCard key={issue.id} issue={issue} onStatusClick={setUpdatingIssue} onDeleteClick={setDeletingIssue} onAssignClick={setAssigningIssue} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default AdminCivicIssues;