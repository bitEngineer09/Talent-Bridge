import React from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useAuth from "../hooks/Auth/useAuth";
import {
  Mail, Phone, ClipboardList, MapPin, Headphones, LogOut,
  ChevronRight, ShieldCheck, UserRound, Star, Calendar, TrendingUp, Heart,
} from "lucide-react";
import useMyBookings from "../hooks/Booking/useMyBookings";

const Profile = () => {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { bookings, isLoading } = useMyBookings();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const recentBookings = bookings
    ?.slice()
    ?.sort((a, b) => new Date(b.bookingDate) - new Date(a.bookingDate))
    ?.slice(0, 2);

  const initial = (currentUser?.name?.charAt(0) ?? "U").toUpperCase();

  const stats = [
    { icon: <ClipboardList size={16} className="text-[#FF6B00]" />, value: "12", label: "Bookings", bg: "bg-[#FF6B00]/10 border-[#FF6B00]/20" },
    { icon: <Star size={16} className="text-amber-400 fill-amber-400" />, value: "4.9", label: "Avg Rating", bg: "bg-amber-400/10 border-amber-400/20" },
    { icon: <Heart size={16} className="text-pink-400" />, value: "5", label: "Saved", bg: "bg-pink-400/10 border-pink-400/20" },
    { icon: <TrendingUp size={16} className="text-emerald-400" />, value: "₹2.4k", label: "Saved", bg: "bg-emerald-400/10 border-emerald-400/20" },
  ];

  const menuGroups = [
    {
      title: "Account",
      items: [
        { label: "My Bookings", sub: "View all your service bookings", icon: ClipboardList, color: "text-[#FF6B00]", bg: "bg-[#FF6B00]/10 border-[#FF6B00]/20", onClick: () => navigate("/dashboard/booked-services") },
        { label: "Saved Addresses", sub: "Manage your saved locations", icon: MapPin, color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20", onClick: () => {} },
        { label: "Help & Support", sub: "FAQs, chat & call support", icon: Headphones, color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/20", onClick: () => navigate("/help-support") },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D1117]">

      {/* ── Cover Banner ── */}
      <div className="relative h-36 sm:h-44 bg-[#FF6B00] overflow-hidden">
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-6 right-24 w-32 h-32 rounded-full bg-black/10" />
        <div className="absolute top-4 left-1/3 w-20 h-20 rounded-full bg-white/5" />
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "20px 20px" }}
        />
        <div className="absolute bottom-4 left-6 sm:left-8">
          <p className="text-orange-100 text-xs uppercase tracking-widest font-semibold">Your Account</p>
          <h1 className="text-white text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5">Profile</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 -mt-6 pb-12 relative z-10">

        {/* ── Profile Card ── */}
        <div className="bg-[#161B22] border border-white/5 rounded-2xl shadow-xl shadow-black/30 p-5 sm:p-6 mb-4">
          <div className="flex items-start gap-4 sm:gap-5">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FF6B00] border-4 border-[#0D1117] shadow-lg shadow-orange-900/30 flex items-center justify-center">
                <span className="text-white text-2xl sm:text-3xl font-extrabold">{initial}</span>
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 w-5 h-5 bg-emerald-400 border-2 border-[#161B22] rounded-full" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-white leading-tight">{currentUser?.name}</h2>
                  <p className="text-xs text-white/35 mt-0.5 flex items-center gap-1">
                    <Calendar size={11} /> Member since 2024
                  </p>
                </div>
                <button className="flex items-center gap-1 text-xs text-[#FF6B00] font-semibold bg-[#FF6B00]/10 border border-[#FF6B00]/20 px-2.5 py-1.5 rounded-xl hover:bg-[#FF6B00]/20 transition-colors shrink-0">
                  Edit
                </button>
              </div>

              <div className="mt-3 space-y-1.5">
                <p className="text-sm text-white/40 flex items-center gap-2">
                  <Mail size={13} className="text-[#FF6B00]/60 shrink-0" />
                  <span className="truncate">{currentUser?.email}</span>
                </p>
                {currentUser?.phone && (
                  <p className="text-sm text-white/40 flex items-center gap-2">
                    <Phone size={13} className="text-[#FF6B00]/60 shrink-0" />
                    {currentUser.phone}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5">
            <span className="flex items-center gap-1.5 bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-xs font-semibold px-3 py-1.5 rounded-full">
              <ShieldCheck size={12} /> Verified Account
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/8 text-white/40 text-xs font-semibold px-3 py-1.5 rounded-full">
              <UserRound size={12} /> Member
            </span>
            <span className="flex items-center gap-1.5 bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-semibold px-3 py-1.5 rounded-full">
              <Star size={12} className="fill-amber-400" /> Top Customer
            </span>
          </div>
        </div>

        {/* ── Stats Row ── */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          {stats.map(({ icon, value, label, bg }) => (
            <div key={label} className={`bg-[#161B22] border ${bg} rounded-2xl p-3 sm:p-4 flex flex-col items-center gap-1.5 shadow-sm`}>
              <div className={`w-8 h-8 rounded-xl border ${bg} flex items-center justify-center`}>
                {icon}
              </div>
              <p className="text-base sm:text-lg font-extrabold text-white leading-none">{value}</p>
              <p className="text-[10px] text-white/35 font-medium text-center">{label}</p>
            </div>
          ))}
        </div>

        {/* ── Recent Bookings ── */}
        <div className="bg-[#161B22] border border-white/5 rounded-2xl shadow-sm p-5 mb-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-bold text-white/80">Recent Bookings</p>
            <button onClick={() => navigate("/dashboard/booked-services")} className="text-xs text-[#FF6B00] font-semibold hover:underline flex items-center gap-0.5">
              View all <ChevronRight size={13} />
            </button>
          </div>
          <div className="flex flex-col items-center justify-center py-6 gap-2">
            <div className="w-12 h-12 rounded-2xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center">
              <ClipboardList size={20} className="text-[#FF6B00]/50" />
            </div>
            {isLoading ? (
              <p className="text-sm text-white/35">Loading...</p>
            ) : recentBookings?.length > 0 ? (
              <div className="space-y-3 w-full">
                {recentBookings.map((b) => (
                  <div
                    key={b.id}
                    onClick={() => navigate("/dashboard/booked-services")}
                    className="border border-white/8 rounded-xl p-3 hover:bg-white/4 cursor-pointer transition"
                  >
                    <p className="text-sm font-semibold text-white/70">{b.services?.[0]?.name || "Service"}</p>
                    <p className="text-xs text-white/30">{new Date(b.bookingDate).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-4 gap-2">
                <p className="text-sm font-medium text-white/40">No recent bookings</p>
              </div>
            )}
            <p className="text-xs text-white/25">Book a service to get started</p>
            <button
              onClick={() => navigate("/services")}
              className="mt-2 bg-[#FF6B00] hover:bg-[#FF8C35] text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shadow-sm shadow-orange-900/30 active:scale-95"
            >
              Browse Services
            </button>
          </div>
        </div>

        {/* ── Menu Groups ── */}
        {menuGroups.map(({ title, items }) => (
          <div key={title} className="bg-[#161B22] border border-white/5 rounded-2xl shadow-sm mb-4 overflow-hidden">
            <div className="px-5 py-3 border-b border-white/5">
              <p className="text-[10px] text-white/25 uppercase tracking-widest font-semibold">{title}</p>
            </div>
            <div className="divide-y divide-white/5">
              {items.map(({ label, sub, icon: Icon, color, bg, onClick }) => (
                <div
                  key={label}
                  onClick={onClick}
                  className="flex items-center justify-between px-5 py-4 hover:bg-white/4 cursor-pointer transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl border ${bg} flex items-center justify-center shrink-0`}>
                      <Icon size={17} className={color} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white/70 group-hover:text-white/90 transition-colors">{label}</p>
                      <p className="text-xs text-white/30 mt-0.5">{sub}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-white/15 group-hover:text-[#FF6B00] group-hover:translate-x-0.5 transition-all" />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* ── Logout ── */}
        <div
          onClick={handleLogout}
          className="bg-[#161B22] border border-red-500/15 rounded-2xl shadow-sm overflow-hidden"
        >
          <div className="flex items-center gap-3.5 px-5 py-4 hover:bg-red-500/8 cursor-pointer transition-colors group">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center group-hover:bg-red-500/15 transition-colors shrink-0">
              <LogOut size={17} className="text-red-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-red-400">Logout</p>
              <p className="text-xs text-white/25 mt-0.5">Sign out of your account</p>
            </div>
          </div>
        </div>

        <p className="text-center text-[11px] text-white/15 mt-6">Talent Bridge v1.0.0</p>
      </div>
    </div>
  );
};

export default Profile;