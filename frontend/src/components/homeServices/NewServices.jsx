import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import useNewServices from '../../hooks/Services/useNewServices';

const NewServices = () => {
  const { newServices, isLoading, error } = useNewServices();
  const navigate = useNavigate();

  const handleNavigate = (title) => {
    const routes = {
      "AC Repair & Service": "/acservices",
      "Electrician Service": "/electrician",
      "Men's Haircut": "/men",
      "Women's HairCut": "/women",
      "Plumber": "/plumber",
      "Home Cleaning": "/homecleaning"
    };
    if (routes[title]) navigate(routes[title]);
  };

  return (
    <div className="mt-0 px-4 sm:px-6 lg:px-12 py-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1.5 flex items-center gap-1.5">
            <Sparkles size={10} /> Just Added
          </p>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
            New Services
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {newServices?.map((item) => (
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
              <div className="absolute top-2.5 left-2.5 text-[9px] bg-[#FF6B00] text-white px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider shadow-lg shadow-orange-900/40">
                New
              </div>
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

export default NewServices;