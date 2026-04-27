import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Wrench, Phone } from "lucide-react";
import useLogin from "../hooks/Auth/useLogin";
import useSignup from "../hooks/Auth/useSignup";

export default function AuthPage() {
    const [isSignup, setIsSignup] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const loginMutation = useLogin();
    const signupMutation = useSignup();
    const [formData, setFormData] = useState({ name: "", phone: "", email: "", password: "" });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isSignup) signupMutation.mutate(formData);
        else loginMutation.mutate({ email: formData.email, password: formData.password });
    };

    const inputClass = `
        w-full bg-white/5 text-white/80 placeholder-white/25 text-sm rounded-xl py-3 pl-10 pr-4
        border border-white/8 focus:border-[#FF6B00]/50 focus:ring-2 focus:ring-[#FF6B00]/10 focus:bg-white/8 focus:outline-none
        transition-all duration-200
    `;

    const stats = [
        { val: "10k+", label: "Verified Professionals" },
        { val: "50k+", label: "Happy Customers" },
        { val: "4.9★", label: "Average Rating" },
    ];

    return (
        <div className="min-h-screen bg-[#0D1117] flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-4xl flex rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/5">

                {/* Left Panel */}
                <div className="hidden md:flex flex-col justify-between bg-[#FF6B00] w-2/5 p-10 relative overflow-hidden">
                    {/* Decorative circles */}
                    <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-1/3 translate-x-1/3 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-black/10 translate-y-1/3 -translate-x-1/4 pointer-events-none" />

                    {/* Logo */}
                    <div className="flex items-center gap-3 relative">
                        <div className="w-9 h-9 bg-white/15 border border-white/25 rounded-xl flex items-center justify-center shrink-0">
                            <Wrench size={17} className="text-white" />
                        </div>
                        <span className="text-white font-bold text-base tracking-tight">Talent Bridge</span>
                    </div>

                    {/* Middle */}
                    <div className="relative">
                        <h2 className="text-white text-2xl font-bold leading-tight mb-3 tracking-tight">
                            {isSignup ? "Start your journey with us" : "Welcome back"}
                        </h2>
                        <p className="text-orange-100 text-sm leading-relaxed mb-10">
                            {isSignup
                                ? "Join thousands of users who book trusted home professionals in minutes."
                                : "Sign in to access your bookings, services, and account settings."}
                        </p>

                        {/* Stats */}
                        <div className="space-y-4">
                            {stats.map(({ val, label }) => (
                                <div key={label} className="flex items-center gap-4">
                                    <span className="text-white text-lg font-bold w-14 shrink-0 tabular-nums">{val}</span>
                                    <div className="flex-1 h-px bg-white/20" />
                                    <span className="text-orange-100 text-xs">{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <p className="text-orange-200 text-xs relative">© 2025 Talent Bridge. All rights reserved.</p>
                </div>

                {/* Right Panel */}
                <div className="flex-1 bg-[#161B22] p-8 sm:p-10 flex flex-col justify-center">

                    {/* Mobile logo */}
                    <div className="flex md:hidden items-center gap-2.5 mb-8">
                        <div className="w-8 h-8 bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-xl flex items-center justify-center">
                            <Wrench size={15} className="text-[#FF6B00]" />
                        </div>
                        <span className="text-white font-bold text-base tracking-tight">Talent Bridge</span>
                    </div>

                    {/* Tab toggle */}
                    <div className="flex bg-white/5 border border-white/8 rounded-xl p-1 mb-8">
                        {["Login", "Sign Up"].map((label, i) => {
                            const active = i === 0 ? !isSignup : isSignup;
                            return (
                                <button
                                    key={label}
                                    onClick={() => setIsSignup(i === 1)}
                                    className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                                        active
                                            ? "bg-[#FF6B00] text-white shadow-md shadow-orange-900/40"
                                            : "text-white/30 hover:text-white/60"
                                    }`}
                                >
                                    {label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Heading */}
                    <div className="mb-6">
                        <h3 className="text-white text-xl font-bold tracking-tight">
                            {isSignup ? "Create your account" : "Sign in to your account"}
                        </h3>
                        <p className="text-white/35 text-sm mt-1">
                            {isSignup ? "Fill in the details below to get started." : "Enter your credentials to continue."}
                        </p>
                    </div>

                    {/* Form */}
                    <form className="space-y-3" onSubmit={handleSubmit}>
                        {isSignup && (
                            <>
                                <div className="relative">
                                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25"><User size={15} /></span>
                                    <input name="name" value={formData.name} onChange={handleChange} type="text" placeholder="Full name" required className={inputClass} />
                                </div>
                                <div className="relative">
                                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25"><Phone size={15} /></span>
                                    <input name="phone" value={formData.phone} onChange={handleChange} type="number" placeholder="Phone number" required className={inputClass} />
                                </div>
                            </>
                        )}

                        <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25"><Mail size={15} /></span>
                            <input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="Email address" required className={inputClass} />
                        </div>

                        <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25"><Lock size={15} /></span>
                            <input name="password" value={formData.password} onChange={handleChange} type={showPassword ? "text" : "password"} placeholder="Password" required className={`${inputClass} pr-11`} />
                            <button type="button" onClick={() => setShowPassword((p) => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-[#FF6B00] transition-colors">
                                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                            </button>
                        </div>

                        {!isSignup && (
                            <div className="flex justify-end pt-0.5">
                                <button type="button" className="text-[#FF6B00] text-xs font-medium hover:underline">Forgot password?</button>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full mt-2 bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-[0.98]
                                       text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2
                                       transition-all duration-150 text-sm shadow-md shadow-orange-900/30 cursor-pointer"
                        >
                            {isSignup ? "Create Account" : "Sign In"}
                            <ArrowRight size={15} />
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-3 my-6">
                        <div className="flex-1 h-px bg-white/8" />
                        <span className="text-white/20 text-[10px] uppercase tracking-widest">or</span>
                        <div className="flex-1 h-px bg-white/8" />
                    </div>

                    <p className="text-center text-white/35 text-sm">
                        {isSignup ? "Already have an account? " : "Don't have an account? "}
                        <button onClick={() => setIsSignup((p) => !p)} className="text-[#FF6B00] font-semibold hover:underline transition-colors">
                            {isSignup ? "Sign In" : "Sign Up"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}