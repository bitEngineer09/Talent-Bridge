import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft, Star, ShoppingCart, ShieldCheck, Zap,
  CheckCircle, ChevronLeft, ChevronRight,
} from "lucide-react";
import useServiceById from "../hooks/Services/useServiceById";
import PageLoader from "../components/Loader/PageLoader";
import useAddToCart from "../hooks/Cart/useAddToCart";
import ButtonLoader from "../components/Loader/ButtonLoader";

const ServiceDetails = () => {
  const navigate = useNavigate();
  const { addToCart, isPending } = useAddToCart();
  const { id } = useParams();
  const { service, isLoading, error } = useServiceById(id);
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    if (!service?.imageUrls?.length) return;
    const interval = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % service.imageUrls.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [service]);

  if (isLoading)
    return <div className="flex items-center justify-center w-full h-full"><PageLoader /></div>;

  if (error || !service)
    return (
      <div className="min-h-screen bg-[#0D1117] flex items-center justify-center">
        <div className="bg-[#161B22] border border-white/5 rounded-2xl p-10 text-center shadow-sm">
          <p className="text-white/35 text-sm">Service not found</p>
          <button onClick={() => navigate(-1)} className="mt-4 text-xs text-[#FF6B00] font-semibold hover:underline">
            ← Go back
          </button>
        </div>
      </div>
    );

  const images = service.imageUrls || [];
  const total = images.length;
  const prev = () => setCurrentImg((p) => (p - 1 + total) % total);
  const next = () => setCurrentImg((p) => (p + 1) % total);
  const handleAddToCart = () => addToCart(service.id);

  const CATEGORY_HIGHLIGHTS = {
    "AC": ["Certified AC technicians with 5+ years experience", "All major brands supported (Voltas, Daikin, LG, etc.)", "Gas refilling & deep coil cleaning included", "Post-service cooling performance check", "90-day service warranty guaranteed"],
    "Plumbing": ["Licensed & background-verified plumbers", "Leak detection with advanced tools", "All pipe materials & fittings supported", "Same-day emergency service available", "Clean workspace — no mess left behind"],
    "Electrical Repair": ["ISI-certified electricians only", "Safe wiring & short-circuit diagnostics", "All appliances & switchboards covered", "Strict safety protocols followed", "Post-repair testing done on-site"],
    "Home Cleaning": ["Professional & background-verified staff", "Advanced tools & safe cleaning agents", "Ideal for post-festival or move-in cleaning", "High hygiene standards guaranteed", "100% satisfaction or re-clean promise"],
    "Electronics Installation": ["Expert installation for all electronics", "TV mounting, home theatre & more", "Cable management included", "Post-install demo & testing provided", "Manufacturer guidelines strictly followed"],
    "Electronics Repair": ["Trained technicians for all major brands", "Genuine spare parts used", "Transparent diagnosis before repair", "Quick turnaround — most repairs same day", "30-day repair warranty included"],
    "Salon Services - Men": ["Experienced & hygienic grooming professionals", "Premium products for hair & skin", "Haircut, beard styling & more", "Relaxing salon experience at home", "Tools sanitized before every session"],
    "Salon Services - Women": ["Certified beauty professionals at your doorstep", "Premium & skin-safe products used", "Hair, skin & nail services available", "Fully hygienic setup at your home", "Customized look as per your preference"],
  };

  const DEFAULT_HIGHLIGHTS = ["Verified & trained professionals", "High quality service guaranteed", "Safe & hygienic practices followed", "Transparent pricing — no hidden charges", "100% satisfaction promise"];
  const highlights = CATEGORY_HIGHLIGHTS[service.category] ?? DEFAULT_HIGHLIGHTS;

  return (
    <div className="min-h-screen bg-[#0D1117] pb-12">

      {/* Back nav */}
      <div className="bg-[#0D1117] border-b border-white/5 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-xs text-white/35 hover:text-[#FF6B00] font-semibold transition-colors"
        >
          <ArrowLeft size={14} /> Back
        </button>
        <span className="text-white/15">/</span>
        <span className="text-xs text-white/30 truncate">{service.name}</span>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* ── Left — Image Carousel ── */}
          <div className="space-y-3">

            {/* Main carousel */}
            <div className="relative rounded-2xl overflow-hidden aspect-4/3 border border-white/5 shadow-xl shadow-black/30 group">
              {images.map((url, i) => (
                <img
                  key={i}
                  src={url}
                  alt={`${service.name} ${i + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${currentImg === i ? "opacity-100" : "opacity-0"}`}
                />
              ))}

              {/* Rating pill */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-full shadow-sm z-10">
                <Star size={12} className="text-amber-400 fill-amber-400" />
                <span className="text-xs font-bold text-white">{service.rating}</span>
                <span className="text-xs text-white/40">/ 5.0</span>
              </div>

              {/* Slide counter */}
              {total > 1 && (
                <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm text-white text-[10px] font-mono px-2 py-1 rounded-full z-10 tabular-nums">
                  {currentImg + 1} / {total}
                </div>
              )}

              {/* Prev / Next arrows */}
              {total > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70
                               border border-white/10 flex items-center justify-center shadow-md
                               opacity-0 group-hover:opacity-100 transition-opacity duration-200 active:scale-95"
                  >
                    <ChevronLeft size={16} className="text-white" />
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70
                               border border-white/10 flex items-center justify-center shadow-md
                               opacity-0 group-hover:opacity-100 transition-opacity duration-200 active:scale-95"
                  >
                    <ChevronRight size={16} className="text-white" />
                  </button>
                </>
              )}

              {/* Dot indicators */}
              {total > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImg(i)}
                      className={`rounded-full transition-all duration-300 ${
                        currentImg === i ? "w-5 h-2 bg-[#FF6B00] shadow-sm" : "w-2 h-2 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Thumbnail strip */}
            {total > 1 && (
              <div className="flex gap-2">
                {images.map((url, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImg(i)}
                    className={`flex-1 aspect-4/3 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                      currentImg === i ? "border-[#FF6B00] shadow-md shadow-orange-900/20" : "border-transparent opacity-50 hover:opacity-80"
                    }`}
                  >
                    <img src={url} alt={`thumb-${i}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust strip */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: <ShieldCheck size={14} className="text-emerald-400" />, text: "Verified Pros", bg: "bg-emerald-400/10 border-emerald-400/20" },
                { icon: <Zap size={14} className="text-amber-400" />, text: "Fast Service", bg: "bg-amber-400/10 border-amber-400/20" },
                { icon: <Star size={14} className="text-[#FF6B00] fill-[#FF6B00]" />, text: "Top Rated", bg: "bg-[#FF6B00]/10 border-[#FF6B00]/20" },
              ].map(({ icon, text, bg }) => (
                <div key={text} className={`flex flex-col items-center gap-1.5 bg-[#161B22] border ${bg} rounded-xl py-3 text-center shadow-sm`}>
                  {icon}
                  <p className="text-[11px] text-white/35 font-medium">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right — Details ── */}
          <div className="flex flex-col gap-4">

            {/* Title card */}
            <div className="bg-[#161B22] border border-white/5 rounded-2xl p-5 shadow-sm">
              <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1">Service Detail</p>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug mb-3">
                {service.name}
              </h1>
              <p className="text-sm text-white/40 leading-relaxed">{service.description}</p>
              <p className="text-xs text-white/30 leading-relaxed mt-3">
                Our deep cleaning service gives your home a complete makeover — from stubborn stains to hidden dust. Professionals use advanced tools and safe agents to clean every corner, ensuring top hygiene standards for your family.
              </p>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/5">
                <span className="flex items-center gap-1.5 text-xs text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1.5 rounded-full font-medium">
                  <Star size={12} className="fill-amber-400 text-amber-400" /> {service.rating} Rating
                </span>
              </div>
            </div>

            {/* Highlights */}
            <div className="bg-[#161B22] border border-white/5 rounded-2xl p-5 shadow-sm">
              <p className="text-xs font-bold text-white/50 mb-3 uppercase tracking-wider">What's Included</p>
              <div className="space-y-2">
                {highlights.map((point) => (
                  <div key={point} className="flex items-start gap-2.5">
                    <CheckCircle size={14} className="text-[#FF6B00]/60 shrink-0 mt-0.5" />
                    <p className="text-xs text-white/35 leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing + CTA */}
            <div className="bg-[#161B22] border border-white/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-end justify-between mb-4">
                <div>
                  <p className="text-xs text-white/30 mb-0.5">Service Price</p>
                  <p className="text-3xl font-extrabold text-[#FF6B00] tabular-nums leading-none">₹{service.price}</p>
                  <p className="text-[11px] text-white/20 mt-1">All taxes included</p>
                </div>
                <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1.5 rounded-full font-semibold">
                  <ShieldCheck size={11} /> Secure Booking
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={isPending}
                  className="flex-1 bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-[0.98] text-white font-bold py-3 rounded-xl
                             shadow-md shadow-orange-900/30 text-sm cursor-pointer transition-all duration-150"
                >
                  {isPending ? <ButtonLoader /> : (
                    <p className="flex items-center justify-center gap-2">
                      <ShoppingCart size={15} /> Add to Cart
                    </p>
                  )}
                </button>
                <button
                  onClick={() => navigate(-1)}
                  className="px-5 py-3 rounded-xl bg-white/5 border border-white/8 text-white/40
                             hover:bg-white/8 hover:text-white/60 font-semibold text-sm
                             transition-all duration-150 active:scale-95 cursor-pointer"
                >
                  <ArrowLeft size={15} />
                </button>
              </div>

              <p className="text-center text-[11px] text-white/20 mt-3 flex items-center justify-center gap-1">
                <ShieldCheck size={10} /> Cancel anytime · No hidden charges
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;