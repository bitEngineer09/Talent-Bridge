import { HandMetal } from "lucide-react";

import useServicesByCategory from "../../hooks/Services/useServicesByCategory";
import { useNavigate } from "react-router-dom";
import { SectionHeader, ServiceCard } from "../homeServices/HomeCleaning";

const MassageForMen = () => {
  const navigate = useNavigate();

  const { services, isLoading, error } =
    useServicesByCategory("Spa & Massage - Men");

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading services</p>;

  return (
    <section className="px-4 sm:px-6 md:px-8 py-6">
      <SectionHeader
        icon={<HandMetal size={20} className="text-blue-400" />}
        title="Massage for Men"
        count={services.length}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {services.map((item) => (
          <ServiceCard
            key={item.id}
            item={item}
            onBook={() => navigate(`/service/${item.id}`)}
          />
        ))}
      </div>
    </section>
  );
};

export default MassageForMen;