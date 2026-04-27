import { Zap, Cpu, Home, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const categories = [
  {
    icon: <Cpu size={15} className="text-[#FF6B00]" />,
    title: "Appliances Repair & Installation",
    subtitle: "Fixing appliances, restoring convenience",
    items: ["Home Appliances Service", "AC Repair Service", "Refrigerator Repair Service", "TV Repair Service", "Air Coolers Repair Service"],
    route: "/acservices",
    iconBg: "bg-[#FF6B00]/10 border border-[#FF6B00]/20",
    dotColor: "bg-[#FF6B00]",
    hoverText: "hover:text-[#FF6B00]",
    btnStyle: "border-[#FF6B00]/25 text-[#FF6B00]/70 hover:bg-[#FF6B00]/10 hover:border-[#FF6B00]/50 hover:text-[#FF6B00]",
  },
  {
    icon: <Home size={15} className="text-emerald-400" />,
    title: "Home Cleaning & Maintenance",
    subtitle: "Professional cleaning, spotless results",
    items: ["Home Cleaning Service", "Bathroom Cleaning Service", "Office Cleaning", "Ground Cleaning", "Dust & Color Removal"],
    route: "/homecleaning",
    iconBg: "bg-emerald-400/10 border border-emerald-400/20",
    dotColor: "bg-emerald-400",
    hoverText: "hover:text-emerald-400",
    btnStyle: "border-emerald-400/25 text-emerald-400/70 hover:bg-emerald-400/10 hover:border-emerald-400/50 hover:text-emerald-400",
  },
  {
    icon: <Zap size={15} className="text-amber-400" />,
    title: "Electrical Technician & Repair",
    subtitle: "Expert electricians at your doorstep",
    items: ["Switch Board Repair", "Fan Repair", "Refrigerator Repair Service", "TV Repair Service", "Inverter Repair"],
    route: "/electrician",
    iconBg: "bg-amber-400/10 border border-amber-400/20",
    dotColor: "bg-amber-400",
    hoverText: "hover:text-amber-400",
    btnStyle: "border-amber-400/25 text-amber-400/70 hover:bg-amber-400/10 hover:border-amber-400/50 hover:text-amber-400",
  },
];

export const Explore = () => {
  const navigate = useNavigate();

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-8 mb-8">
      <div className="mb-8">
        <p
          onClick={() => navigate("/services")}
          className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1.5 cursor-pointer"
        >
          🗂️ Browse
        </p>
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
          Explore, Repair & Service
        </h1>
        <p className="text-sm text-white/35 mt-1.5">
          Quick fixes, lasting solutions for every need
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.title}
            className="group bg-[#161B22] border border-white/5 rounded-2xl overflow-hidden
                       hover:border-[#FF6B00]/20 hover:-translate-y-1.5
                       hover:shadow-xl hover:shadow-black/40
                       transition-all duration-300 flex flex-col"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${cat.iconBg}`}>
                  {cat.icon}
                </div>
                <h2 className={`text-sm font-bold text-white/80 ${cat.hoverText} transition-colors duration-200 leading-snug`}>
                  {cat.title}
                </h2>
              </div>
              <p className="text-xs text-white/35 pl-[42px]">{cat.subtitle}</p>
            </div>

            {/* Items */}
            <div className="p-5 flex-1 space-y-2.5">
              {cat.items.map((item) => (
                <div
                  key={item}
                  className={`flex items-center gap-2.5 text-sm text-white/35 ${cat.hoverText} cursor-pointer transition-colors duration-150 group/item`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${cat.dotColor} opacity-40 group-hover/item:opacity-100 flex-shrink-0 transition-opacity`} />
                  {item}
                </div>
              ))}
            </div>

            {/* Footer Button */}
            <div className="px-5 pb-5">
              <button
                onClick={() => navigate(cat.route)}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl
                           bg-transparent border text-sm font-semibold
                           ${cat.btnStyle} active:scale-[0.98] transition-all duration-200`}
              >
                View All <ArrowRight size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};