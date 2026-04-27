import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#0D1117]">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        <div className="shrink-0 h-full">
          <Sidebar />
        </div>

        <div className="flex-1 relative overflow-y-auto ">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;