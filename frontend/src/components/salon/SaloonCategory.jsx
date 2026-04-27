import React from "react";
import { useNavigate } from "react-router-dom";

const SalonCategory = () => {
  const navigate = useNavigate();

  return (
    <div className="h-[100%] px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-semibold text-center mb-8">
        Salon at Home
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        
        {/* Women */}
        <div
          onClick={() => navigate("/women")}
          className="cursor-pointer border rounded-2xl p-6 shadow hover:shadow-lg transition"
        >
          <img
            src="https://plus.unsplash.com/premium_photo-1663040686680-ca196914af15?q=80&w=
            1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Women Salon"
            className="h-48 w-full object-cover rounded-xl"
          />
          <h2 className="mt-4 text-xl font-semibold">Salon for Women</h2>
          <p className="text-gray-500 text-sm mt-1">
            HairCut, Waxing, facial, cleanup & more
          </p>
        </div>

        {/* Men */}
        <div
          onClick={() => navigate("/men")}
          className="cursor-pointer border rounded-2xl p-6 shadow hover:shadow-lg transition"
        >
          <img
            src="https://images.unsplash.com/photo-1599198548056-806ca787a648?q=80&w=687&auto=format&fit=
            crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Men Salon"
            className="h-48 w-full object-cover rounded-xl"
          />
          <h2 className="mt-4 text-xl font-semibold">Salon for Men</h2>
          <p className="text-gray-500 text-sm mt-1">
            Haircut, shave, beard grooming, facial & more
          </p>
        </div>

      </div>
    </div>
  );
};

export default SalonCategory;
