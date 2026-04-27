import React, { useEffect, useState } from "react";
import { ImagePlus, X, Upload, Tag, FileText, IndianRupee, Layers, CheckCircle } from "lucide-react";
import useCreateService from "../../hooks/Admin/useCreateService";
import toast from "react-hot-toast";
import ButtonLoader from "../../components/Loader/ButtonLoader";

const CATEGORIES = [
    "AC", "Plumbing", "Electrical Repair", "Home Cleaning",
    "Electronics Installation", "Electronics Repair",
    "Salon Services - Men", "Salon Services - Women",
    "Spa & Massage - Men", "Spa & Massage - Women",
];

export default function AdminCreateService() {
    const { mutate: createService, isPending } = useCreateService();
    const [form, setForm] = useState({ name: "", description: "", category: "", price: "", isActive: true });
    const [images, setImages] = useState([]);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleImageChange = (e) => {
        const files = [...e.target.files];
        const remaining = 3 - images.length;
        const toAdd = files.slice(0, remaining).map((file) => ({ file, preview: URL.createObjectURL(file) }));
        setImages((prev) => [...prev, ...toAdd]);
    };

    const removeImage = (index) => setImages((prev) => prev.filter((_, i) => i !== index));

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", form.name);
        formData.append("description", form.description);
        formData.append("category", form.category);
        formData.append("price", form.price);
        formData.append("isActive", form.isActive ? "true" : "false");
        images.forEach(({ file }) => formData.append("images", file));
        createService(formData, {
            onSuccess: () => { setForm({ name: "", description: "", category: "", price: "", isActive: true }); setImages([]); },
            onError: () => toast.error("Error creating service."),
        });
    };

    useEffect(() => {
        return () => { images.forEach((img) => URL.revokeObjectURL(img.preview)); };
    }, [images]);

    const inputClass = `w-full bg-white/5 text-white/70 placeholder-white/25 text-sm rounded-xl px-4 py-3
        border border-white/8 focus:outline-none focus:border-[#FF6B00]/50 focus:ring-2 focus:ring-[#FF6B00]/10
        transition-all duration-200`;

    return (
        <div className="min-h-screen bg-[#0D1117] py-10 px-6">
            <div className="max-w-5xl mx-auto">

                <div className="mb-8">
                    <p className="text-[11px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1">Admin Panel</p>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Create New Service</h1>
                    <p className="text-white/35 text-sm mt-1">Fill in the details and upload images to publish a service.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid lg:grid-cols-5 gap-5">

                        {/* LEFT — Form */}
                        <div className="lg:col-span-3 space-y-4">

                            <div className="bg-[#161B22] border border-white/5 rounded-2xl p-6 space-y-5 shadow-sm">
                                <p className="text-[10px] text-white/30 uppercase tracking-widest font-semibold">Service Details</p>

                                <div className="space-y-1.5">
                                    <label className="text-xs text-white/35 font-medium flex items-center gap-2 uppercase tracking-wider">
                                        <Tag size={12} className="text-[#FF6B00]" /> Name
                                    </label>
                                    <input name="name" value={form.name} placeholder="e.g. Split AC Deep Cleaning" onChange={handleChange} required className={inputClass} />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs text-white/35 font-medium flex items-center gap-2 uppercase tracking-wider">
                                        <FileText size={12} className="text-[#FF6B00]" /> Description
                                    </label>
                                    <textarea name="description" value={form.description} placeholder="Brief description of what this service includes..." onChange={handleChange} required rows={4} className={`${inputClass} resize-none`} />
                                    <p className="text-[11px] text-white/20 text-right">{form.description.length}/100 chars</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs text-white/35 font-medium flex items-center gap-2 uppercase tracking-wider">
                                            <Layers size={12} className="text-[#FF6B00]" /> Category
                                        </label>
                                        <select name="category" value={form.category} onChange={handleChange} required
                                            className={`${inputClass} cursor-pointer`} style={{ backgroundColor: "#161B22" }}>
                                            <option value="" disabled style={{ background: "#161B22" }}>Select…</option>
                                            {CATEGORIES.map((cat) => <option key={cat} value={cat} style={{ background: "#161B22", color: "#ffffffb3" }}>{cat}</option>)}
                                        </select>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-xs text-white/35 font-medium flex items-center gap-2 uppercase tracking-wider">
                                            <IndianRupee size={12} className="text-[#FF6B00]" /> Price
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25 text-sm">₹</span>
                                            <input name="price" value={form.price} type="number" placeholder="499" onChange={handleChange} required min={0} className={`${inputClass} pl-8`} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Status */}
                            <div className="bg-[#161B22] border border-white/5 rounded-2xl p-5 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-white/70 font-medium">Service Visibility</p>
                                        <p className="text-xs text-white/30 mt-0.5">Control whether this service is visible to users</p>
                                    </div>
                                    <button type="button"
                                        onClick={() => setForm((p) => ({ ...p, isActive: !p.isActive }))}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 cursor-pointer ${form.isActive ? "bg-[#FF6B00]" : "bg-white/15"}`}>
                                        <span className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${form.isActive ? "translate-x-6" : "translate-x-1"}`} />
                                    </button>
                                </div>
                                <div className="mt-4">
                                    <span className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border transition-all duration-300 w-fit
                                        ${form.isActive ? "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" : "text-white/30 bg-white/5 border-white/8"}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${form.isActive ? "bg-emerald-400 animate-pulse" : "bg-white/20"}`} />
                                        {form.isActive ? "Active — visible to users" : "Inactive — hidden from users"}
                                    </span>
                                </div>
                            </div>

                            {/* Submit */}
                            <button type="submit" disabled={isPending}
                                className="w-full bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed
                                           text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2
                                           transition-all duration-200 shadow-md shadow-orange-900/30 cursor-pointer">
                                {isPending ? <ButtonLoader /> : <><Upload size={15} /> Publish Service</>}
                            </button>
                        </div>

                        {/* RIGHT — Images */}
                        <div className="lg:col-span-2">
                            <div className="bg-[#161B22] border border-white/5 rounded-2xl p-6 sticky top-6 shadow-sm">

                                <div className="flex items-center justify-between mb-1">
                                    <p className="text-[10px] text-white/30 uppercase tracking-widest font-semibold">Service Images</p>
                                    <span className="text-[11px] text-white/20 tabular-nums font-medium">{images.length}/3</span>
                                </div>
                                <p className="text-xs text-white/30 mb-5">Upload up to 3 photos for this service</p>

                                {/* Progress bar */}
                                <div className="h-1 bg-white/5 rounded-full mb-5 overflow-hidden">
                                    <div className="h-full bg-[#FF6B00] rounded-full transition-all duration-500" style={{ width: `${(images.length / 3) * 100}%` }} />
                                </div>

                                {/* Primary slot */}
                                <div className="relative group aspect-video rounded-xl overflow-hidden border-2 border-dashed border-white/8 hover:border-[#FF6B00]/30 transition-colors mb-3">
                                    {images[0] ? (
                                        <>
                                            <img src={images[0].preview} alt="primary" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <button type="button" onClick={() => removeImage(0)} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <div className="w-9 h-9 bg-red-500 rounded-full flex items-center justify-center shadow-lg"><X size={14} className="text-white" /></div>
                                            </button>
                                            <div className="absolute bottom-2 left-2 text-[10px] bg-[#FF6B00] text-white px-2 py-0.5 rounded-full font-medium">Cover</div>
                                        </>
                                    ) : (
                                        <label className="absolute inset-0 flex flex-col items-center justify-center gap-2 cursor-pointer group/inner">
                                            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center group-hover/inner:border-[#FF6B00]/30 transition-colors">
                                                <ImagePlus size={18} className="text-white/20 group-hover/inner:text-[#FF6B00] transition-colors" />
                                            </div>
                                            <div className="text-center">
                                                <p className="text-xs text-white/35 font-medium">Upload cover image</p>
                                                <p className="text-[11px] text-white/20 mt-0.5">PNG, JPG up to 5MB</p>
                                            </div>
                                            <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} disabled={images.length >= 3} />
                                        </label>
                                    )}
                                </div>

                                {/* Two small slots */}
                                <div className="grid grid-cols-2 gap-3">
                                    {[1, 2].map((idx) => (
                                        <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden border-2 border-dashed border-white/8 hover:border-[#FF6B00]/30 transition-colors">
                                            {images[idx] ? (
                                                <>
                                                    <img src={images[idx].preview} alt={`img-${idx}`} className="w-full h-full object-cover" />
                                                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                    <button type="button" onClick={() => removeImage(idx)} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <div className="w-7 h-7 bg-red-500 rounded-full flex items-center justify-center"><X size={12} className="text-white" /></div>
                                                    </button>
                                                </>
                                            ) : (
                                                <label className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 cursor-pointer group/inner">
                                                    <ImagePlus size={16} className="text-white/20 group-hover/inner:text-[#FF6B00] transition-colors" />
                                                    <span className="text-[11px] text-white/20 group-hover/inner:text-[#FF6B00] transition-colors">Add</span>
                                                    <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} disabled={images.length >= 3} />
                                                </label>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Tips */}
                                <div className="mt-5 pt-4 border-t border-white/5 space-y-2">
                                    {["Use clear, well-lit photos", "Show the service in action", "Avoid blurry or dark images"].map((tip, i) => (
                                        <div key={i} className="flex items-center gap-2">
                                            <CheckCircle size={11} className="text-[#FF6B00]/40 shrink-0" />
                                            <p className="text-[11px] text-white/30">{tip}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}