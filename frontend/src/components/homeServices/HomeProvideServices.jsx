import { useNavigate } from "react-router-dom";
import { ArrowRight, Home } from 'lucide-react';
import useServices from "../../hooks/Admin/useServices.js";
import { useEffect, useState } from "react";

const HomeProvideServices = () => {
  const { services, isLoading, error } = useServices();
  const [randomServices, setRandomServices] = useState([]);

  useEffect(() => {
    if (services?.length) {
      const filtered = services.filter(service =>
        service.category === "Electronics Installation" ||
        service.category === "Electronics Repair"
      );

      const selected = filtered
        .slice()
        .sort(() => Math.random() - 0.5)
        .slice(0, 5);

      setRandomServices(selected);
    }
  }, [services]);

  const navigate = useNavigate();

  const handleNavigate = (title) => {
    const routes = {
      "Home Installation": "/homeinstallation",
      "Home Repair": "/home-repair-services",
      "Salon at home": "/salooncategory"
    };
    if (routes[title]) navigate(routes[title]);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1.5 flex items-center gap-1.5">
            <Home size={10} /> At Your Doorstep
          </p>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
            Home Repair & Installation
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {randomServices.map((item) => (
          <div
            key={item.id}
            onClick={() => navigate(`/service/${item.id}`)}
            className="group bg-[#161B22] border border-white/5 rounded-2xl overflow-hidden cursor-pointer
                       hover:border-[#FF6B00]/30 hover:-translate-y-1.5
                       hover:shadow-xl hover:shadow-black/40
                       transition-all duration-300"
          >
            <div className="overflow-hidden relative aspect-square">
              <img
                src={item.imageUrls[0]}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="p-4">
              <h2 className="text-sm font-semibold text-white/90 group-hover:text-[#FF6B00] transition-colors duration-200 line-clamp-1 mb-1">
                {item.name}
              </h2>
              <p className="text-xs text-white/35 line-clamp-2 leading-relaxed mb-3">
                {item.description}
              </p>
              <div className="flex justify-between items-center pt-3 border-t border-white/5">
                <span className="flex items-center gap-1 text-amber-400 text-xs font-medium">
                  ⭐ {item.rating}
                </span>
                <span className="font-bold text-[#FF6B00] text-sm tabular-nums">
                  ₹ {item.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeProvideServices;