import React, { useContext } from "react";
import { Scissors } from "lucide-react";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";
import useServicesByCategory from "../../hooks/Services/useServicesByCategory";
import { SectionHeader, ServiceCard } from "../homeServices/HomeCleaning";


const HairCut = () => {
  const { addToCart } = useContext(CartContext);

  const { services, isLoading, error } =
    useServicesByCategory("Salon Services - Men");

  const handleBookNow = (service) => {
    addToCart(service);
    toast.success("Service added to your cart 🛒");
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading services</p>;

  return (
    <section className="px-4 sm:px-6 md:px-8 py-6">
      <SectionHeader
        icon={<Scissors size={20} className="text-blue-400" />}
        title="Men's Hair Cut Services"
        count={services.length}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((item) => (
          <ServiceCard
            key={item.id}
            item={item}
            onBook={() => handleBookNow(item)}
          />
        ))}
      </div>
    </section>
  );
};

export default HairCut;