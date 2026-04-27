import React from "react";
import { Flower2 } from "lucide-react";
import useServicesByCategory from "../../hooks/Services/useServicesByCategory";
import { useNavigate } from "react-router-dom";
import { SectionHeader, ServiceCard } from "../homeServices/HomeCleaning";

const SpaForWomen = () => {
  const navigate = useNavigate();
  const { services, isLoading, error } =
    useServicesByCategory("Spa & Massage - Women");

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading services</p>;

  return (
    <section className="px-4 sm:px-6 md:px-8 py-6">
      <SectionHeader
        icon={<Flower2 size={20} className="text-pink-400" />}
        title="Spa for Women"
        count={services.length}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((item) => (
          <ServiceCard
            key={item.id}
            item={item}
            onBook={() => navigate(`/service/${item.id}`)}
            btnColor="bg-pink-600 hover:bg-pink-500 hover:shadow-pink-500/20"
          />
        ))}
      </div>
    </section>
  );
};

export default SpaForWomen;