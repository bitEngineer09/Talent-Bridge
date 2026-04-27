import React from 'react';
import MostBooked from '../components/MostBooked';
import NewServices from '../components/NewServices';
import { useNavigate } from 'react-router-dom';
import HomeProvideServices from '../components/homeServices/HomeProvideServices';
import { Footer } from '../components/Footer';
import { ArrowRight } from 'lucide-react';

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0D1117] min-h-screen">
      <MostBooked />

      <div className="mx-12 h-px bg-white/5" />

      <NewServices />

      <div className="mx-12 h-px bg-white/5" />

      <HomeProvideServices />

      <div className="flex justify-center py-10">
        <button
          onClick={() => navigate("/services")}
          className="flex items-center gap-2 text-sm font-semibold text-white/40
                     hover:text-[#FF6B00] border border-white/8 hover:border-[#FF6B00]/30
                     bg-white/4 hover:bg-[#FF6B00]/8
                     px-6 py-3 rounded-full transition-all duration-200"
        >
          Explore more services <ArrowRight size={14} />
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default Services;