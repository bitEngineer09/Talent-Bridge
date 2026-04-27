import { useState } from "react";
import useLogin from "../../hooks/Auth/useLogin";
import { Mail, Lock, Zap, ArrowRight, Eye, EyeOff, Wrench } from "lucide-react";

const TechnicianLogin = () => {
  const loginMutation = useLogin();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = () => {
  loginMutation.mutate(form, {
    onSuccess: (res) => {
      console.log("LOGIN RESPONSE:", res);

      const token = res?.data?.token;

      if (token) {
        localStorage.setItem("token", token);

        // redirect
        window.location.href = "/technician/dashboard";
      }
    }
  });
};

  return (
    <div className="min-h-screen bg-[#0D1117] flex items-center justify-center px-4">

      {/* Subtle background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF6B00]/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative w-full max-w-sm">

        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 mb-4">
            <Wrench size={24} className="text-[#FF6B00]" />
          </div>
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <span className="text-white font-bold text-xl">Talent</span>
            <span className="text-[#FF6B00] font-bold text-xl">Bridge</span>
          </div>
          <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold flex items-center justify-center gap-1">
            <Zap size={9} /> Technician Portal
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#161B22] border border-white/5 rounded-2xl p-6 shadow-2xl shadow-black/50">

          {/* Card header */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white tracking-tight">Welcome back</h2>
            <p className="text-sm text-white/40 mt-1">Sign in to manage your tasks</p>
          </div>

          {/* Email field */}
          <div className="mb-4">
            <label className="block text-[11px] text-white/40 uppercase tracking-widest font-semibold mb-2">
              Email
            </label>
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                <Mail size={14} className="text-white/30" />
              </div>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full bg-[#0D1117] border border-white/8 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/20
                           focus:outline-none focus:border-[#FF6B00]/50 focus:ring-1 focus:ring-[#FF6B00]/20
                           transition-all duration-200"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>

          {/* Password field */}
          <div className="mb-6">
            <label className="block text-[11px] text-white/40 uppercase tracking-widest font-semibold mb-2">
              Password
            </label>
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                <Lock size={14} className="text-white/30" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full bg-[#0D1117] border border-white/8 rounded-xl pl-10 pr-11 py-3 text-sm text-white placeholder-white/20
                           focus:outline-none focus:border-[#FF6B00]/50 focus:ring-1 focus:ring-[#FF6B00]/20
                           transition-all duration-200"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors duration-200"
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {/* Submit button */}
          <button
            onClick={handleSubmit}
            disabled={loginMutation.isPending}
            className="w-full flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#e85f00] disabled:opacity-50 disabled:cursor-not-allowed
                       text-white font-semibold text-sm py-3 rounded-xl
                       transition-all duration-200 hover:shadow-lg hover:shadow-orange-900/40 active:scale-95"
          >
            {loginMutation.isPending ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in…
              </>
            ) : (
              <>
                Sign In
                <ArrowRight size={15} />
              </>
            )}
          </button>

          {/* Error message */}
          {loginMutation.isError && (
            <p className="mt-4 text-center text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl py-2.5 px-3">
              {loginMutation.error?.response?.data?.message || "Invalid credentials"}
            </p>
          )}
        </div>

        <p className="mt-6 text-center text-[11px] text-white/20">
          TalentBridge · Technician Portal
        </p>
      </div>
    </div>
  );
};

export default TechnicianLogin;