import React, { useState, useEffect, useMemo } from "react";
import {
    ImagePlus, X, Pencil, Trash2, CheckCircle, XCircle,
    Package, Snowflake, Wrench, Zap, Brush, Scissors, Tv, Plug, HeartHandshake, User, Sparkles
} from "lucide-react";
import useServices from "../../hooks/Admin/useServices";
import useDeleteService from "../../hooks/Admin/useDeleteService";
import useUpdateService from "../../hooks/Admin/useUpdateService";
import ButtonLoader from "../../components/Loader/ButtonLoader";

const CATEGORIES = [
    "AC", "Plumbing", "Electrical Repair", "Home Cleaning",
    "Electronics Installation", "Electronics Repair",
    "Salon Services - Men", "Salon Services - Women",
    "Spa & Massage - Men", "Spa & Massage - Women",
];

const CATEGORY_ICONS = {
    "AC": Snowflake, "Plumbing": Wrench, "Electrical Repair": Zap,
    "Home Cleaning": Brush, "Electronics Installation": Tv, "Electronics Repair": Plug,
    "Salon Services - Men": Scissors, "Salon Services - Women": Sparkles,
    "Spa & Massage - Men": HeartHandshake, "Spa & Massage - Women": HeartHandshake,
};

const AdminAllServices = () => {
    const { services, isLoading } = useServices();
    const deleteService = useDeleteService();
    const updateService = useUpdateService();

    const [editingService, setEditingService] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [updatingId, setUpdatingId] = useState(null);
    const [existingImages, setExistingImages] = useState([]);
    const [newImages, setNewImages] = useState([]);

    useEffect(() => {
        return () => { newImages.forEach((img) => URL.revokeObjectURL(img.preview)); };
    }, [newImages]);

    const totalImages = existingImages.length + newImages.length;

    const handleDelete = (id) => { if (confirm("Delete this service?")) deleteService.mutate(id); };

    const startEdit = (service) => {
        setEditingService(service.id);
        setEditForm({ ...service });
        setExistingImages(service.imageUrls || []);
        setNewImages([]);
    };

    const cancelEdit = () => {
        newImages.forEach((img) => URL.revokeObjectURL(img.preview));
        setEditingService(null);
        setNewImages([]);
        setExistingImages([]);
    };

    const handleImageChange = (e) => {
        const files = [...e.target.files];
        const remaining = 3 - totalImages;
        const toAdd = files.slice(0, remaining).map((file) => ({ file, preview: URL.createObjectURL(file) }));
        setNewImages((prev) => [...prev, ...toAdd]);
    };

    const removeExistingImage = (index) => setExistingImages((prev) => prev.filter((_, i) => i !== index));
    const removeNewImage = (index) => {
        setNewImages((prev) => { URL.revokeObjectURL(prev[index].preview); return prev.filter((_, i) => i !== index); });
    };

    const handleUpdate = () => {
        const formData = new FormData();
        formData.append("name", editForm.name);
        formData.append("description", editForm.description);
        formData.append("category", editForm.category);
        formData.append("price", editForm.price);
        formData.append("isActive", editForm.isActive ? "true" : "false");
        existingImages.forEach((url) => formData.append("existingImageUrls", url));
        newImages.forEach(({ file }) => formData.append("images", file));
        setUpdatingId(editingService);
        updateService.mutate({ id: editingService, data: formData }, {
            onSuccess: () => { setUpdatingId(null); cancelEdit(); },
            onError: () => setUpdatingId(null),
        });
    };

    const totalServices = services?.length || 0;
    const activeServices = services?.filter(s => s.isActive).length || 0;

    const servicesByCategory = useMemo(() => {
        const grouped = {};
        services?.forEach((service) => {
            if (!grouped[service.category]) grouped[service.category] = [];
            grouped[service.category].push(service);
        });
        return grouped;
    }, [services]);

    if (isLoading)
        return (
            <div className="min-h-screen bg-[#0D1117] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 border-2 border-[#FF6B00] border-t-transparent rounded-full animate-spin" />
                    <p className="text-white/35 text-sm tracking-widest uppercase">Loading services</p>
                </div>
            </div>
        );

    const inputClass = `w-full p-2.5 bg-white/5 border border-white/8 rounded-xl text-sm text-white/70
        placeholder-white/25 focus:outline-none focus:border-[#FF6B00]/50 focus:ring-2 focus:ring-[#FF6B00]/10 transition-all`;

    return (
        <div className="min-h-screen bg-[#0D1117] text-white/70">
            {/* Top bar */}
            <div className="sticky top-0 z-10 bg-[#0D1117]/90 backdrop-blur border-b border-white/5 px-8 py-4 flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-white">Service Management</h1>
                    <p className="text-xs text-white/30 mt-0.5">{totalServices} total · {activeServices} active</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-emerald-400/10 border border-emerald-400/20 rounded-lg px-3 py-1.5">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs text-emerald-400 font-medium">{activeServices} Live</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/5 border border-white/8 rounded-lg px-3 py-1.5">
                        <Package size={13} className="text-white/30" />
                        <span className="text-xs text-white/35 font-medium">{totalServices - activeServices} Inactive</span>
                    </div>
                </div>
            </div>

            <div className="px-8 py-8 space-y-12">
                {CATEGORIES.map((category) => {
                    const categoryServices = servicesByCategory[category] || [];
                    const Icon = CATEGORY_ICONS[category];
                    return (
                        <section key={category}>
                            <div className="flex items-center gap-3 mb-5">
                                <span className="text-white/40">
                                    {Icon && <Icon size={20} />}
                                </span>
                                <div className="flex items-center gap-3">
                                    <h2 className="text-base font-semibold text-white/60 tracking-tight">{category}</h2>
                                    <span className="text-xs bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] px-2 py-0.5 rounded-full">
                                        {categoryServices?.length || 0}
                                    </span>
                                </div>
                                <div className="flex-1 h-px bg-white/5 ml-2" />
                            </div>

                            {!categoryServices?.length ? (
                                <div className="border border-dashed border-white/8 rounded-xl p-8 text-center">
                                    <p className="text-white/20 text-sm">No services in this category</p>
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {categoryServices.map((service) => (
                                        <div key={service.id}
                                            className={`group relative bg-[#161B22] rounded-2xl border transition-all duration-300
                                                ${editingService === service.id
                                                    ? "border-[#FF6B00]/40 shadow-lg shadow-orange-900/20"
                                                    : "border-white/5 hover:border-[#FF6B00]/20 hover:shadow-lg hover:shadow-black/30 hover:-translate-y-0.5"
                                                }`}
                                        >
                                            {editingService === service.id ? (
                                                <div className="p-5 space-y-4">
                                                    <div className="flex items-center justify-between pb-3 border-b border-white/5">
                                                        <span className="text-xs font-semibold text-[#FF6B00] uppercase tracking-widest">Editing</span>
                                                        <button onClick={cancelEdit} className="w-6 h-6 rounded-full bg-white/5 hover:bg-red-500/15 hover:text-red-400 flex items-center justify-center transition-colors text-white/30">
                                                            <X size={12} />
                                                        </button>
                                                    </div>

                                                    <div className="space-y-1.5">
                                                        <label className="text-xs text-white/30 font-medium uppercase tracking-wider block">Name</label>
                                                        <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className={inputClass} />
                                                    </div>

                                                    <div className="space-y-1.5">
                                                        <label className="text-xs text-white/30 font-medium uppercase tracking-wider block">Price (₹)</label>
                                                        <div className="relative">
                                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">₹</span>
                                                            <input type="number" min={0} value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} className={`${inputClass} pl-7`} />
                                                        </div>
                                                    </div>

                                                    <div className="space-y-1.5">
                                                        <label className="text-xs text-white/30 font-medium uppercase tracking-wider block">Description</label>
                                                        <textarea value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} rows={3} className={`${inputClass} resize-none`} />
                                                    </div>

                                                    <div className="space-y-1.5">
                                                        <label className="text-xs text-white/30 font-medium uppercase tracking-wider block">Category</label>
                                                        <select value={editForm.category} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                                                            className={inputClass} style={{ backgroundColor: "#161B22" }}>
                                                            {CATEGORIES.map((cat) => <option key={cat} value={cat} style={{ background: "#161B22" }}>{cat}</option>)}
                                                        </select>
                                                    </div>

                                                    <div className="flex items-center justify-between p-3 bg-white/4 rounded-xl border border-white/8">
                                                        <div>
                                                            <p className="text-sm text-white/60 font-medium">Service Status</p>
                                                            <p className="text-xs text-white/25 mt-0.5">Visible to users?</p>
                                                        </div>
                                                        <button type="button"
                                                            onClick={() => setEditForm((p) => ({ ...p, isActive: !p.isActive }))}
                                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 cursor-pointer ${editForm.isActive ? "bg-[#FF6B00]" : "bg-white/15"}`}>
                                                            <span className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${editForm.isActive ? "translate-x-6" : "translate-x-1"}`} />
                                                        </button>
                                                    </div>

                                                    <div>
                                                        <div className="flex items-center justify-between mb-2">
                                                            <label className="text-xs text-white/30 font-medium uppercase tracking-wider">Images</label>
                                                            <span className="text-xs text-white/20 tabular-nums">{totalImages}/3</span>
                                                        </div>
                                                        <div className="grid grid-cols-3 gap-2">
                                                            {existingImages.map((url, i) => (
                                                                <div key={`ex-${i}`} className="relative group/img aspect-square rounded-xl overflow-hidden border border-white/8">
                                                                    <img src={url} loading="lazy" alt="" className="w-full h-full object-cover" />
                                                                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover/img:opacity-100 transition-opacity" />
                                                                    <button type="button" onClick={() => removeExistingImage(i)} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity">
                                                                        <div className="w-7 h-7 bg-red-500 rounded-full flex items-center justify-center"><X size={12} className="text-white" /></div>
                                                                    </button>
                                                                </div>
                                                            ))}
                                                            {newImages.map((img, i) => (
                                                                <div key={`new-${i}`} className="relative group/img aspect-square rounded-xl overflow-hidden border border-[#FF6B00]/30">
                                                                    <img src={img.preview} loading="lazy" alt="" className="w-full h-full object-cover" />
                                                                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover/img:opacity-100 transition-opacity" />
                                                                    <button type="button" onClick={() => removeNewImage(i)} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity">
                                                                        <div className="w-7 h-7 bg-red-500 rounded-full flex items-center justify-center"><X size={12} className="text-white" /></div>
                                                                    </button>
                                                                </div>
                                                            ))}
                                                            {Array.from({ length: 3 - totalImages }).map((_, i) => (
                                                                <label key={`empty-${i}`} className="aspect-square rounded-xl border-2 border-dashed border-white/8 hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/5 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all duration-200 group/add">
                                                                    <ImagePlus size={16} className="text-white/20 group-hover/add:text-[#FF6B00] transition-colors" />
                                                                    <span className="text-xs text-white/20 group-hover/add:text-[#FF6B00] transition-colors">Add</span>
                                                                    <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} disabled={totalImages >= 3} />
                                                                </label>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    <div className="flex gap-2 pt-1">
                                                        <button onClick={handleUpdate} disabled={updatingId === service.id}
                                                            className="flex-1 bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-95 disabled:opacity-50 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-all duration-150 flex items-center justify-center gap-2 shadow-sm shadow-orange-900/30">
                                                            {updatingId === service.id ? <ButtonLoader /> : <><CheckCircle size={14} /> Save Changes</>}
                                                        </button>
                                                        <button onClick={cancelEdit} className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/8 active:scale-95 text-white/30 hover:text-white/60 text-sm font-medium transition-all duration-150 flex items-center gap-1.5 border border-white/8">
                                                            <XCircle size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="p-5">
                                                    <div className="flex items-start justify-between mb-3">
                                                        <div>
                                                            {service.isActive ? (
                                                                <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full">
                                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Active
                                                                </span>
                                                            ) : (
                                                                <span className="flex items-center gap-1.5 text-xs font-medium text-white/30 bg-white/5 border border-white/8 px-2 py-0.5 rounded-full">
                                                                    <span className="w-1.5 h-1.5 rounded-full bg-white/20" /> Inactive
                                                                </span>
                                                            )}
                                                        </div>
                                                        <span className="text-[#FF6B00] font-bold text-lg tabular-nums">₹{service.price}</span>
                                                    </div>

                                                    <h3 className="font-semibold text-white/80 text-base mb-1.5 leading-snug">{service.name}</h3>
                                                    <p className="text-white/30 text-xs leading-relaxed mb-4 line-clamp-3">{service.description}</p>

                                                    {service.imageUrls?.length > 0 && (
                                                        <div className="flex gap-2 mb-4">
                                                            {service.imageUrls.map((img, i) => (
                                                                <img key={i} loading="lazy" src={img} alt="" className="w-14 h-14 rounded-xl object-cover border border-white/8 group-hover:border-white/15 transition-colors" />
                                                            ))}
                                                        </div>
                                                    )}

                                                    <div className="h-px bg-white/5 mb-4" />

                                                    <div className="flex gap-2">
                                                        <button onClick={() => startEdit(service)}
                                                            className="flex items-center gap-1.5 bg-[#FF6B00]/10 hover:bg-[#FF6B00]/15 border border-[#FF6B00]/20 text-[#FF6B00] px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 active:scale-95">
                                                            <Pencil size={12} /> Edit
                                                        </button>
                                                        <button onClick={() => handleDelete(service.id)}
                                                            className="flex items-center gap-1.5 bg-white/5 hover:bg-red-500/10 border border-white/8 hover:border-red-400/20 text-white/30 hover:text-red-400 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 active:scale-95">
                                                            <Trash2 size={12} /> Delete
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    );
                })}
            </div>
        </div>
    );
};

export default AdminAllServices;