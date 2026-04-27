import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search, ArrowRight, Star, ShieldCheck, Clock, ChevronRight,
  Wind, Wrench, Zap, Sparkles, Scissors, Paintbrush,
  CheckCircle2, Users, Award, TrendingUp,
} from "lucide-react";

const POPULAR_SEARCHES = [
  { label: "AC Repair", category: "AC" },
  { label: "House Cleaning", category: "Cleaning" },
  { label: "Electrician", category: "Electrical" },
  { label: "Plumber", category: "Plumbing" },
  { label: "Salon", category: "Salon" },
];

const SERVICE_PILLS = [
  { Icon: Wind, label: "AC Repair", category: "AC", color: "text-sky-400", bg: "bg-sky-400/10", border: "border-sky-400/20" },
  { Icon: Wrench, label: "Plumbing", category: "Plumbing", color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
  { Icon: Zap, label: "Electrical", category: "Electrical", color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/20" },
  { Icon: Sparkles, label: "Cleaning", category: "Cleaning", color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
  { Icon: Scissors, label: "Men's Salon", category: "Salon", color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
  { Icon: Paintbrush, label: "Women's Salon", category: "Salon", color: "text-pink-400", bg: "bg-pink-400/10", border: "border-pink-400/20" },
];

const TRUST_STATS = [
  { icon: <Star size={15} className="text-amber-400 fill-amber-400" />, value: "4.8", label: "Avg Rating" },
  { icon: <ShieldCheck size={15} className="text-emerald-400" />, value: "50k+", label: "Happy Customers" },
  { icon: <Clock size={15} className="text-[#FF6B00]" />, value: "60 min", label: "Avg Response" },
];

const HOW_IT_WORKS = [
  { Icon: Search, step: "01", title: "Search a Service", desc: "Find the service you need from our wide catalog of home solutions." },
  { Icon: CheckCircle2, step: "02", title: "Book Instantly", desc: "Choose a time slot and confirm your booking in under 2 minutes." },
  { Icon: Users, step: "03", title: "Pro Arrives", desc: "A verified, background-checked professional shows up at your door." },
  { Icon: Star, step: "04", title: "Rate & Review", desc: "Share your experience and help others find the best professionals." },
];

const SHOWCASE_NUMBERS = [
  { Icon: Users, value: "50,000+", label: "Happy Customers", color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
  { Icon: Award, value: "10,000+", label: "Verified Pros", color: "text-sky-400", bg: "bg-sky-400/10", border: "border-sky-400/20" },
  { Icon: TrendingUp, value: "98%", label: "Satisfaction Rate", color: "text-[#FF6B00]", bg: "bg-[#FF6B00]/10", border: "border-[#FF6B00]/20" },
  { Icon: Clock, value: "2 min", label: "Avg Booking Time", color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
];

const LandingHero = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeWord, setActiveWord] = useState(0);

  const rotatingWords = ["Home.", "Office.", "Doorstep.", "Budget."];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWord((prev) => (prev + 1) % rotatingWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-[#0D1117]">

      {/* ═══════════════════════════════════════
          SECTION 1 — Hero
      ═══════════════════════════════════════ */}
      <section className="relative overflow-hidden">

        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#FF6B00]/6 blur-3xl" />
          <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-[#FF6B00]/4 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: "radial-gradient(circle, #FF6B00 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-20 sm:pb-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* LEFT */}
            <div>
              <div className="inline-flex items-center gap-2 bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-pulse" />
                Trusted Home Services Platform
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold text-white leading-[1.08] tracking-tight mb-5">
                Experts for
                <br />
                <span className="relative inline-block">
                  <span className="text-[#FF6B00]">Your&nbsp;</span>
                  <span
                    key={activeWord}
                    className="inline-block text-[#FF6B00]"
                    style={{ animation: "fadeSlideIn 0.4s ease forwards" }}
                  >
                    {rotatingWords[activeWord]}
                  </span>
                </span>
              </h1>

              <p className="text-white/40 text-base sm:text-lg leading-relaxed mb-8 max-w-md">
                Book verified professionals for repairs, cleaning, salon, and more — right at your doorstep. Fast, reliable, and affordable.
              </p>

              {/* Search bar */}
              <div className="flex items-center gap-2 bg-[#161B22] border border-white/10 hover:border-[#FF6B00]/30 rounded-2xl p-2 shadow-lg mb-4 max-w-lg transition-colors duration-200">
                <Search size={17} className="text-white/25 ml-2 shrink-0" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search for a service..."
                  className="flex-1 bg-transparent text-white placeholder-white/25 text-sm focus:outline-none py-1.5 px-1"
                  onClick={() => navigate("/services")}
                />
                <button
                  onClick={() => navigate("/services")}
                  className="bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-95 text-white text-sm font-bold px-5 py-2.5 rounded-xl
                             transition-all duration-150 flex items-center gap-1.5 shrink-0 shadow-sm shadow-orange-900/40"
                >
                  Search <ArrowRight size={14} />
                </button>
              </div>

              {/* Popular searches */}
              <div className="flex flex-wrap items-center gap-2 mb-10">
                <span className="text-xs text-white/25 font-medium">Popular:</span>
                {POPULAR_SEARCHES.map(({ label, category }) => (
                  <button
                    key={label}
                    onClick={() => navigate(`/services?category=${category}`)}
                    className="text-xs text-white/40 hover:text-[#FF6B00] bg-white/5 hover:bg-[#FF6B00]/10 border border-white/8
                               hover:border-[#FF6B00]/30 px-3 py-1 rounded-full transition-all duration-150 font-medium"
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Trust stats */}
              <div className="flex items-center gap-6">
                {TRUST_STATS.map(({ icon, value, label }, i) => (
                  <React.Fragment key={label}>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center shrink-0">
                        {icon}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white leading-none">{value}</p>
                        <p className="text-[11px] text-white/35 mt-0.5">{label}</p>
                      </div>
                    </div>
                    {i < TRUST_STATS.length - 1 && <div className="w-px h-8 bg-white/8" />}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* RIGHT — Service card */}
            <div className="relative hidden lg:block">
              <div className="relative bg-[#161B22] border border-white/8 rounded-3xl p-6 shadow-2xl shadow-black/40">
                <div className="flex items-center justify-between mb-5">
                  <p className="text-sm font-bold text-white/80">Our Services</p>
                  <button
                    onClick={() => navigate("/services")}
                    className="flex items-center gap-1 text-xs text-[#FF6B00] font-semibold hover:gap-2 transition-all duration-150"
                  >
                    View all <ChevronRight size={13} />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  {SERVICE_PILLS.map(({ Icon, label, color, bg, border, category }) => (
                    <button
                      key={label}
                      onClick={() => navigate(`/services?category=${category}`)}
                      className="flex flex-col items-center gap-2 p-4 bg-white/4 hover:bg-[#FF6B00]/10 border border-white/6
                                 hover:border-[#FF6B00]/25 rounded-2xl transition-all duration-200 group active:scale-95"
                    >
                      <div className={`w-10 h-10 rounded-xl ${bg} border ${border} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                        <Icon size={18} className={color} />
                      </div>
                      <span className="text-xs text-white/40 font-medium text-center leading-tight">{label}</span>
                    </button>
                  ))}
                </div>

                {/* CTA strip */}
                <div className="flex items-center gap-3 p-3.5 bg-[#FF6B00] rounded-2xl">
                  <div className="flex -space-x-2">
                    {["A", "B", "C"].map((l, i) => (
                      <div key={i} className="w-7 h-7 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-white text-[10px] font-bold">
                        {l}
                      </div>
                    ))}
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-xs font-semibold">10,000+ Verified Pros</p>
                    <p className="text-orange-200 text-[11px]">Ready to help you today</p>
                  </div>
                  <button
                    onClick={() => navigate("/services")}
                    className="bg-[#0D1117] hover:bg-[#161B22] text-[#FF6B00] text-xs font-bold px-3 py-1.5 rounded-xl transition-colors shrink-0"
                  >
                    Book Now
                  </button>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-6 bg-[#161B22] border border-white/8 rounded-2xl px-4 py-3 shadow-xl shadow-black/40 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0">
                  <Star size={18} className="text-amber-400 fill-amber-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/80">Top Rated</p>
                  <p className="text-[11px] text-white/35">4.9 · 12k+ reviews</p>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-[#161B22] border border-white/8 rounded-2xl px-4 py-3 shadow-xl shadow-black/40 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center shrink-0">
                  <Clock size={16} className="text-[#FF6B00]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/80">Quick Booking</p>
                  <p className="text-[11px] text-white/35">In under 2 minutes</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 2 — Numbers / Social Proof
      ═══════════════════════════════════════ */}
      <section className="border-y border-white/5 bg-[#0A0E14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {SHOWCASE_NUMBERS.map(({ Icon, value, label, color, bg, border }) => (
              <div key={label} className="flex flex-col items-center gap-3 p-6 bg-[#161B22] border border-white/6 rounded-2xl text-center">
                <div className={`w-11 h-11 rounded-xl ${bg} border ${border} flex items-center justify-center`}>
                  <Icon size={20} className={color} />
                </div>
                <div>
                  <p className={`text-2xl font-extrabold ${color} leading-none`}>{value}</p>
                  <p className="text-white/40 text-xs mt-1 font-medium">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 3 — How It Works
      ═══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-2">Simple Process</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">How It Works</h2>
          <p className="text-white/35 text-sm mt-2 max-w-sm mx-auto">From search to service — effortless and transparent every step of the way.</p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">

          {/* Connector line (desktop only) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {HOW_IT_WORKS.map(({ Icon, step, title, desc }, i) => (
            <div key={step} className="relative flex flex-col items-center text-center p-6 bg-[#161B22] border border-white/6 rounded-2xl group hover:border-[#FF6B00]/20 transition-colors duration-200">
              {/* Step number */}
              <span className="absolute top-4 right-4 text-[10px] font-bold text-white/15">{step}</span>

              {/* Icon */}
              <div className="w-12 h-12 rounded-2xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center mb-4 group-hover:bg-[#FF6B00]/15 transition-colors duration-200">
                <Icon size={20} className="text-[#FF6B00]" />
              </div>

              <h3 className="text-sm font-bold text-white mb-1.5">{title}</h3>
              <p className="text-xs text-white/35 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 4 — Bottom CTA Banner
      ═══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#FF6B00]/15 via-[#FF6B00]/8 to-transparent border border-[#FF6B00]/20 rounded-3xl px-8 py-12 text-center">

          {/* Background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#FF6B00]/10 rounded-full blur-3xl" />
          </div>

          <div className="relative">
            <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-3">Get Started</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight">
              Your Home Deserves the Best
            </h2>
            <p className="text-white/40 text-sm max-w-md mx-auto mb-7 leading-relaxed">
              Join 50,000+ happy customers who trust Talent Bridge for all their home service needs.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => navigate("/services")}
                className="bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-95 text-white text-sm font-bold px-7 py-3 rounded-xl
                           transition-all duration-150 flex items-center gap-2 shadow-lg shadow-orange-900/30"
              >
                Explore Services <ArrowRight size={15} />
              </button>
              <button
                onClick={() => navigate("/services")}
                className="bg-white/5 hover:bg-white/8 border border-white/10 hover:border-white/20 text-white/60 hover:text-white
                           text-sm font-semibold px-7 py-3 rounded-xl transition-all duration-150"
              >
                View All Pros
              </button>
            </div>

            {/* Mini trust row */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-7">
              {["No hidden charges", "Background-verified pros", "60-min response time"].map((text) => (
                <div key={text} className="flex items-center gap-1.5 text-white/30 text-xs">
                  <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default LandingHero;