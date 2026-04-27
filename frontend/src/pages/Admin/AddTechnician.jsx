import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    User, Phone, Wrench, ToggleLeft, ToggleRight,
    ArrowRight, ArrowLeft, CheckCircle2, ChevronDown
} from "lucide-react";
import useCreateTechnician from '../../hooks/Technicians/useCreateTechnician.js';

const SPECIALIZATIONS = [
    "Plumbing", "Electrical", "Carpentry", "HVAC / AC Repair",
    "Painting", "Appliance Repair", "Cleaning", "Pest Control",
    "Masonry", "Landscaping", "Other",
];

const AddTechnician = () => {
    const navigate = useNavigate();
    const { createTechnician, isPending } = useCreateTechnician();
    const [form, setForm] = useState({
        name: "",
        phone: "",
        specialization: "",
        isAvailable: true,
        email: "",
        password: ""
    });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const set = (key, val) => {
        setForm((p) => ({ ...p, [key]: val }));
        setErrors((p) => ({ ...p, [key]: "" }));
    };

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = "Name is required";
        else if (form.name.trim().length > 30) e.name = "Max 30 characters";
        if (!form.phone.trim()) e.phone = "Phone is required";
        else if (!/^\d{10}$/.test(form.phone.trim())) e.phone = "Enter a valid 10-digit phone number";
        if (!form.specialization) e.specialization = "Please select a specialization";
        if (!form.email.trim()) e.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";

        if (!form.password.trim()) e.password = "Password is required";
        else if (form.password.length < 6) e.password = "Min 6 characters";
        return e;
    };

    const handleSubmit = () => {
        const e = validate();
        if (Object.keys(e).length) { setErrors(e); return; }
        createTechnician(form, { onSuccess: () => setSubmitted(true) });
    };

    const inputBase = `w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white/70
        placeholder-white/25 focus:outline-none focus:ring-1 transition-all duration-200`;
    const inputOk = `border-white/8 focus:border-[#FF6B00]/50 focus:ring-[#FF6B00]/15`;
    const inputErr = `border-red-400/30 bg-red-400/5 focus:border-red-400/50 focus:ring-red-400/15`;

    // ── Success screen ──────────────────────────────────────────────────────
    if (submitted) {
        return (
            <div className="min-h-screen bg-[#0D1117] flex items-center justify-center p-4">
                <div className="bg-[#161B22] border border-white/5 rounded-2xl shadow-xl shadow-black/30 p-8 max-w-sm w-full text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 size={32} className="text-emerald-400" />
                    </div>
                    <h2 className="text-xl font-extrabold text-white mb-1">Technician Added!</h2>
                    <p className="text-sm text-white/35 mb-1">
                        <span className="font-semibold text-white/60">{form.name}</span> has been registered successfully.
                    </p>
                    <p className="text-xs text-white/20 mb-6">{form.specialization} · {form.phone}</p>
                    <div className="flex gap-2.5">
                        <button
                            onClick={() => {
                                setForm({
                                    name: "",
                                    phone: "",
                                    specialization: "",
                                    isAvailable: true,
                                    email: "",
                                    password: ""
                                });
                            }}
                            className="flex-1 py-3 rounded-xl border border-white/8 text-sm font-bold text-white/40
                                       hover:bg-white/5 hover:text-[#FF6B00] hover:border-[#FF6B00]/25 transition-all duration-200"
                        >
                            Add Another
                        </button>
                        <button
                            onClick={() => navigate(-1)}
                            className="flex-1 py-3 rounded-xl bg-[#FF6B00] hover:bg-[#FF8C35] text-white text-sm font-bold
                                       transition-all duration-200 shadow-md shadow-orange-900/30"
                        >
                            Done
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // ── Main form ───────────────────────────────────────────────────────────
    return (
        <div className="min-h-screen bg-[#0D1117] p-4 sm:p-6 pb-12">
            <div className="max-w-lg mx-auto">

                {/* Back */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-1.5 text-xs text-white/35 hover:text-[#FF6B00]
                               font-semibold mb-5 transition-colors"
                >
                    <ArrowLeft size={13} /> Back
                </button>

                {/* Header */}
                <div className="mb-6">
                    <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1">Admin</p>
                    <h2 className="text-2xl font-extrabold text-white tracking-tight">Add Technician</h2>
                    <p className="text-xs text-white/35 mt-1">Fill in the details to register a new technician.</p>
                </div>

                {/* Card */}
                <div className="bg-[#161B22] border border-white/5 rounded-2xl shadow-sm p-5 sm:p-6 space-y-5">

                    {/* Name */}
                    <div>
                        <label className="flex items-center gap-1.5 text-xs font-bold text-white/40 uppercase tracking-wider mb-2">
                            <User size={12} className="text-[#FF6B00]" /> Full Name
                        </label>
                        <input
                            type="text"
                            maxLength={30}
                            placeholder="e.g. Rahul Sharma"
                            value={form.name}
                            onChange={(e) => set("name", e.target.value)}
                            className={`${inputBase} ${errors.name ? inputErr : inputOk}`}
                        />
                        <div className="flex items-center justify-between mt-1">
                            {errors.name
                                ? <p className="text-[11px] text-red-400">{errors.name}</p>
                                : <span />}
                            <p className="text-[10px] text-white/20 ml-auto">{form.name.length}/30</p>
                        </div>
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="flex items-center gap-1.5 text-xs font-bold text-white/40 uppercase tracking-wider mb-2">
                            <Phone size={12} className="text-[#FF6B00]" /> Phone Number
                        </label>
                        <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-white/25 select-none">+91</span>
                            <input
                                type="tel"
                                maxLength={10}
                                placeholder="9876543210"
                                value={form.phone}
                                onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))}
                                className={`${inputBase} ${errors.phone ? inputErr : inputOk} pl-10`}
                            />
                        </div>
                        {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="text-xs font-bold text-white/40 mb-2 block">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="e.g. rahul@gmail.com"
                            value={form.email}
                            onChange={(e) => set("email", e.target.value)}
                            className={`${inputBase} ${errors.email ? inputErr : inputOk}`}
                        />
                        {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-xs font-bold text-white/40 mb-2 block">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={form.password}
                            onChange={(e) => set("password", e.target.value)}
                            className={`${inputBase} ${errors.password ? inputErr : inputOk}`}
                        />
                        {errors.password && <p className="text-[11px] text-red-400 mt-1">{errors.password}</p>}
                    </div>

                    {/* Specialization */}
                    <div>
                        <label className="flex items-center gap-1.5 text-xs font-bold text-white/40 uppercase tracking-wider mb-2">
                            <Wrench size={12} className="text-[#FF6B00]" /> Specialization
                        </label>
                        <div className="relative">
                            <select
                                value={form.specialization}
                                onChange={(e) => set("specialization", e.target.value)}
                                className={`${inputBase} ${errors.specialization ? inputErr : inputOk} appearance-none cursor-pointer pr-10
                                    ${!form.specialization ? "text-white/25" : "text-white/70"}`}
                                style={{ backgroundColor: "transparent" }}
                            >
                                <option value="" disabled hidden style={{ background: "#161B22" }}>Select a specialization</option>
                                {SPECIALIZATIONS.map((s) => (
                                    <option key={s} value={s} style={{ background: "#161B22", color: "#ffffffb3" }}>{s}</option>
                                ))}
                            </select>
                            <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none" />
                        </div>
                        {errors.specialization && <p className="text-[11px] text-red-400 mt-1">{errors.specialization}</p>}
                    </div>

                    {/* Divider */}
                    <div className="border-t border-dashed border-white/8" />

                    {/* Availability toggle */}
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-white/70">Availability Status</p>
                            <p className="text-[11px] text-white/30 mt-0.5">
                                {form.isAvailable ? "Technician is currently available" : "Technician is currently unavailable"}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => set("isAvailable", !form.isAvailable)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold
                                transition-all duration-200 ${form.isAvailable
                                    ? "bg-emerald-400/10 border-emerald-400/25 text-emerald-400 hover:bg-emerald-400/20"
                                    : "bg-white/5 border-white/10 text-white/30 hover:bg-white/8"}`}
                        >
                            {form.isAvailable
                                ? <><ToggleRight size={15} className="text-emerald-400" /> Available</>
                                : <><ToggleLeft size={15} /> Unavailable</>}
                        </button>
                    </div>
                </div>

                {/* Summary pill */}
                {(form.name || form.phone || form.specialization) && (
                    <div className="mt-4 bg-[#161B22] border border-white/5 rounded-xl p-3.5 flex flex-wrap gap-2">
                        {form.name && (
                            <span className="text-[11px] bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] px-2.5 py-1 rounded-full font-medium">
                                👤 {form.name}
                            </span>
                        )}
                        {form.phone && (
                            <span className="text-[11px] bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] px-2.5 py-1 rounded-full font-medium">
                                📞 +91 {form.phone}
                            </span>
                        )}
                        {form.specialization && (
                            <span className="text-[11px] bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] px-2.5 py-1 rounded-full font-medium">
                                🔧 {form.specialization}
                            </span>
                        )}
                        <span className={`text-[11px] px-2.5 py-1 rounded-full font-medium border
                            ${form.isAvailable
                                ? "bg-emerald-400/10 border-emerald-400/20 text-emerald-400"
                                : "bg-white/5 border-white/8 text-white/30"}`}>
                            {form.isAvailable ? "✅ Available" : "⛔ Unavailable"}
                        </span>
                    </div>
                )}

                {/* Submit */}
                <button
                    onClick={handleSubmit}
                    disabled={isPending}
                    className="w-full mt-4 bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-[0.98] text-white py-3.5 rounded-xl
                               font-bold text-sm transition-all duration-200 shadow-md shadow-orange-900/30
                               disabled:opacity-60 flex items-center justify-center gap-2"
                >
                    {isPending ? (
                        <>
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Registering…
                        </>
                    ) : (
                        <>Register Technician <ArrowRight size={14} /></>
                    )}
                </button>

            </div>
        </div>
    );
};

export default AddTechnician;