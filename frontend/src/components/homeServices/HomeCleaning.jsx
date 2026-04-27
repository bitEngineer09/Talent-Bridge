import React from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Star, ShoppingCart } from "lucide-react";
import useServicesByCategory from "../../hooks/Services/useServicesByCategory";

// ── Shared SectionHeader ──
export const SectionHeader = ({ icon, title, count }) => (
  <div className="flex items-center justify-between mb-5">
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <h2 className="text-base sm:text-lg font-extrabold text-white tracking-tight">{title}</h2>
      {count !== undefined && (
        <span className="text-xs bg-white/5 border border-white/8 text-white/35 px-2 py-0.5 rounded-full font-medium">
          {count}
        </span>
      )}
    </div>
  </div>
);

// ── Shared ServiceCard ──
export const ServiceCard = ({ item, onBook }) => (
  <div className="group bg-[#161B22] border border-white/5 rounded-2xl overflow-hidden
                  hover:border-[#FF6B00]/30 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/40
                  transition-all duration-300">
    {/* Image */}
    <div className="overflow-hidden h-44 relative">
      <img
        src={item.imageUrls?.[0]}
        alt={item.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      {/* Rating badge */}
      <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-amber-400 text-[11px] font-bold px-2 py-1 rounded-full shadow-sm">
        <Star size={11} fill="currentColor" /> {item.rating}
      </div>
    </div>

    <div className="p-4">
      <h3 className="text-sm font-bold text-white/80 line-clamp-1 group-hover:text-[#FF6B00] transition-colors">{item.name}</h3>
      <p className="text-xs text-white/30 mt-1 line-clamp-2 leading-relaxed">{item.description}</p>

      {/* Price + Button row */}
      <div className="flex items-center gap-2 mt-3">
        <span className="text-[#FF6B00] font-extrabold text-base tabular-nums shrink-0">
          ₹{item.price}
        </span>
        <button
          onClick={onBook}
          className="flex-1 bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-95 text-white py-2.5 rounded-xl text-xs font-bold
                     transition-all duration-150 flex items-center justify-center gap-1.5 shadow-sm shadow-orange-900/30 cursor-pointer"
        >
          <ShoppingCart size={13} /> Book Now
        </button>
      </div>
    </div>
  </div>
);

const HomeCleaning = () => {
  const navigate = useNavigate();
  const { services, isLoading, error } = useServicesByCategory("Home Cleaning");

  if (isLoading) return <p className="text-white/35 text-sm px-8 py-6">Loading...</p>;
  if (error) return <p className="text-red-400 text-sm px-8 py-6">Error loading services</p>;

  return (
    <section className="px-4 sm:px-6 md:px-8 py-7">
      <SectionHeader
        icon={<Sparkles size={16} className="text-[#FF6B00]" />}
        title="Home Cleaning"
        count={services.length}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {services.map((item) => (
          <ServiceCard key={item.id} item={item} onBook={() => navigate(`/service/${item.id}`)} />
        ))}
      </div>
    </section>
  );
};

export default HomeCleaning;