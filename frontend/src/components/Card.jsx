import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaBolt } from "react-icons/fa";
import toast from "react-hot-toast";

const Card = ({ services, heading }) => {
  console.log(services);
  const { addToCart } = useContext(CartContext);

  const handleBookNow = (service) => {
    addToCart(service);
    toast.success("Service added to your cart 🛒");
  };

  return (
    <div className="px-4 sm:px-6 md:px-8 mt-8">
      <h2 className="text-xl sm:text-2xl font-semibold mb-6 flex items-center gap-2">
        <FaBolt className="text-yellow-500" />
        {heading}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {services?.map((item) => (
          <div
            key={item.id}
            className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-40 sm:h-44 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="text-base sm:text-lg font-semibold">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1">{item.desc}</p>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mt-4">
                <div>
                  <p className="text-blue-600 font-bold">₹{item.price}</p>
                  <p className="text-xs text-gray-400">{item.duration} mins</p>
                </div>

                <span className="text-sm">⭐ {item.rating}</span>
                <button
                  onClick={() => handleBookNow(item)}
                  className="bg-blue-500 text-white px-4 py-1.5 rounded-md 
                  text-sm hover:bg-blue-600 cursor-pointer w-full sm:w-auto"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
