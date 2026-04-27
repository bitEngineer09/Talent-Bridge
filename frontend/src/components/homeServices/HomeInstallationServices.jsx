import { Hammer } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useServicesByCategory from "../../hooks/Services/useServicesByCategory";
import { SectionHeader, ServiceCard } from "./HomeCleaning";

const HomeInstallationServices = () => {
  const navigate = useNavigate();

  const { services, isLoading, error } =
    useServicesByCategory("Electronics Installation");

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading services</p>;

  return (
    <section className="px-4 sm:px-6 md:px-8 py-7">
      <SectionHeader
        icon={<Hammer size={16} className="text-rose-500" />}
        title="Home Installation"
        count={services.length}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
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

export default HomeInstallationServices;