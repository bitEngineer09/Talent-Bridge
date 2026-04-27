import React, { useContext } from "react";
import { Sparkles } from "lucide-react";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";
import { SectionHeader, ServiceCard } from "../HomeCleaning";

const womenWaxingServices = [
  { id: 1, title: "Full Arms Waxing", description: "Smooth & hair-free arms with gentle wax", price: 399, rating: 4.7, image: "https://images.unsplash.com/photo-1702312687180-617eeeea9228?q=80&w=1974&auto=format&fit=crop" },
  { id: 2, title: "Full Legs Waxing", description: "Complete leg waxing for long-lasting smoothness", price: 599, rating: 4.8, image: "https://plus.unsplash.com/premium_photo-1664187386640-4e16e16e6918?w=600&auto=format&fit=crop&q=60" },
  { id: 3, title: "Underarms Waxing", description: "Quick & gentle underarm hair removal", price: 199, rating: 4.6, image: "https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?q=80&w=1170&auto=format&fit=crop" },
  { id: 4, title: "Full Body Waxing", description: "Complete body waxing by trained professional", price: 1499, rating: 4.9, image: "https://plus.unsplash.com/premium_photo-1661485131607-067ed1dce6da?q=80&w=1170&auto=format&fit=crop" },
];

const WaxingWomen = () => {
  const { addToCart } = useContext(CartContext);
  const handleBookNow = (service) => { addToCart(service); toast.success("Service added to your cart 🛒"); };

  return (
    <section className="px-4 sm:px-6 md:px-8 py-6">
      <SectionHeader icon={<Sparkles size={20} className="text-pink-400" />} title="Waxing for Women" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {womenWaxingServices.map((item) => (
          <ServiceCard key={item.id} item={item} onBook={() => handleBookNow(item)} btnColor="bg-pink-600 hover:bg-pink-500 hover:shadow-pink-500/20" />
        ))}
      </div>
    </section>
  );
};

export default WaxingWomen;