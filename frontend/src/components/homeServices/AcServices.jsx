import React from "react";
import { Wind } from "lucide-react";
import useServicesByCategory from "../../hooks/Services/useServicesByCategory";
import { useNavigate } from "react-router-dom";
import { SectionHeader, ServiceCard } from "./HomeCleaning";

const AcServices = () => {
  const navigate = useNavigate();
  const { services, isLoading, error } = useServicesByCategory("AC");

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading services</p>;

  return (
    <section className="px-4 sm:px-6 md:px-8 py-7">
      <SectionHeader
        icon={<Wind size={16} className="text-rose-500" />}
        title="AC Repair & Installation"
        count={services.length}
      />

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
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

export default AcServices;