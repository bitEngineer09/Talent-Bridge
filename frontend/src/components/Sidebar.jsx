import React, { useState } from "react";
import {
  Home,
  LayoutDashboard,
  Wrench,
  AlertCircle,
  ShoppingCart,
  User,
  Bookmark,
  ChevronDown,
  LogOut,
  Plus,
  ListChecks,
  Users,
  IndianRupee,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import useLogout from "../hooks/Auth/useLogout";
import useAuth from "../hooks/Auth/useAuth";
import useCart from "../hooks/Cart/useCart";

const Sidebar = () => {
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const ROLE = currentUser?.role;
  const logoutMutation = useLogout();

  const { cart } = useCart();
  const cartCount = cart?.length || 0;

  const isActive = (path) => location.pathname === path;
  const isOpen = hovered;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setDashboardOpen(false); }}
      className={`
        relative h-full bg-[#0D1117] border-r border-white/5 text-white/40
        flex flex-col py-5 transition-all duration-300 ease-in-out overflow-hidden
        ${isOpen ? "w-60 px-3" : "w-17 px-3"}
      `}
    >

      {/* Nav */}
      <ul className="flex flex-col gap-0.5 flex-1">

        {ROLE === "ADMIN" ? (
          <>
            {isOpen && (
              <p className="text-[10px] text-[#FF6B00]/70 uppercase tracking-widest font-semibold px-3 pt-1 pb-2">Admin</p>
            )}
            <SidebarItem to="/admin/add-technician" icon={<User size={17} />} text="Add Technician" isOpen={isOpen} active={isActive("/admin/add-technician")} />
            <SidebarItem to="/admin/technicians" icon={<Users size={17} />} text="Technicians" isOpen={isOpen} active={isActive("/admin/technicians")} />
            <SidebarItem to="/admin/create-service" icon={<Plus size={17} />} text="Create Service" isOpen={isOpen} active={isActive("/admin/create-service")} />
            <SidebarItem to="/admin/services" icon={<ListChecks size={17} />} text="All Services" isOpen={isOpen} active={isActive("/admin/services")} />
            <SidebarItem to="/admin/bookings" icon={<IndianRupee size={17} />} text="All Bookings" isOpen={isOpen} active={isActive("/admin/bookings")} />
            <SidebarItem to="/admin/civic-issues" icon={<AlertCircle size={17} />} text="Civic Issues" isOpen={isOpen} active={isActive("/admin/civic-issues")} />
          </>
        ) : ROLE === "TECHNICIAN" ? (
          // FOR TECHNICIAN
          <>
            {isOpen && (
              <p className="text-[10px] text-[#FF6B00]/70 uppercase tracking-widest font-semibold px-3 pt-1 pb-2">
                Technician
              </p>
            )}

            <SidebarItem
              to="/technician/dashboard"
              icon={<LayoutDashboard size={17} />}
              text="Technician Dashboard"
              isOpen={isOpen}
              active={isActive("/technician/dashboard")}
            />
          </>
        ) : (
          <>
            <SidebarItem to="/" icon={<Home size={17} />} text="Home" isOpen={isOpen} active={isActive("/")} />
            {!currentUser && (
              <SidebarItem
                to="/technician/login"
                icon={<Wrench size={17} />}
                text="Technician Login"
                isOpen={isOpen}
                active={isActive("/technician/login")}
              />
            )}

            <div>
              <button
                onClick={() => isOpen && setDashboardOpen((p) => !p)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
                  hover:bg-[#FF6B00]/10 hover:text-white/80 cursor-pointer border border-transparent
                  ${!isOpen && "justify-center"}
                  ${dashboardOpen && isOpen ? "text-white/80 bg-[#FF6B00]/10 border-[#FF6B00]/15" : ""}
                `}
              >
                <LayoutDashboard size={17} className="shrink-0" />
                {isOpen && (
                  <>
                    <span className="flex-1 text-left text-sm font-medium whitespace-nowrap">Dashboard</span>
                    <ChevronDown size={14} className={`transition-transform duration-300 ${dashboardOpen ? "rotate-180 text-[#FF6B00]" : ""}`} />
                  </>
                )}
              </button>

              <div className={`flex flex-col gap-0.5 overflow-hidden transition-all duration-300 ${dashboardOpen && isOpen ? "max-h-40 mt-1 opacity-100" : "max-h-0 opacity-0"}`}>
                <SidebarSubItem to="/dashboard/profile" icon={<User size={14} />} text="Profile" isOpen={isOpen} active={isActive("/dashboard/profile")} />
                <SidebarSubItem to="/dashboard/booked-services" icon={<Bookmark size={14} />} text="Booked Services" isOpen={isOpen} active={isActive("/dashboard/booked-services")} />
              </div>
            </div>

            <SidebarItem to="/services" icon={<Wrench size={17} />} text="Services" isOpen={isOpen} active={isActive("/services")} />
            <SidebarItem to="/report" icon={<AlertCircle size={17} />} text="Report" isOpen={isOpen} active={isActive("/report")} />
            <SidebarItem to="/cart" icon={<ShoppingCart size={17} />} text="Cart" isOpen={isOpen} active={isActive("/cart")} badge={cartCount > 0 ? cartCount : null} />
          </>
        )}
      </ul>

      {/* User strip */}
      {isOpen && currentUser && (
        <div className="mx-1 mb-3 p-3 rounded-xl bg-[#FF6B00]/8 border border-[#FF6B00]/15">
          <p className="text-xs font-semibold text-white/80 truncate">{currentUser.name || "User"}</p>
          <p className="text-[11px] text-white/35 truncate mt-0.5">{currentUser.email || ROLE}</p>
        </div>
      )}

      <div className="h-px bg-white/5 mx-1 mb-3" />

      {currentUser ? (
        <button
          onClick={() => logoutMutation.mutate()}
          className={`
            flex items-center gap-2.5 px-3 py-2.5 rounded-xl
            text-white/35 hover:text-[#FF6B00] hover:bg-[#FF6B00]/10
            border border-transparent hover:border-[#FF6B00]/20
            transition-all duration-200 cursor-pointer group
            ${!isOpen && "justify-center"}
          `}
        >
          <LogOut size={17} className="shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" />
          {isOpen && <span className="text-sm font-medium whitespace-nowrap">Logout</span>}
        </button>
      ) : (
        <button
          onClick={() => navigate("/auth")}
          className={`
            flex items-center gap-2.5 px-3 py-2.5 rounded-xl
            text-white/35 hover:text-emerald-400 hover:bg-emerald-400/10
            border border-transparent hover:border-emerald-400/20
            transition-all duration-200 cursor-pointer
            ${!isOpen && "justify-center"}
          `}
        >
          <User size={17} className="shrink-0" />
          {isOpen && <span className="text-sm font-medium whitespace-nowrap">Sign In</span>}
        </button>
      )}
    </div>
  );
};

const SidebarItem = ({ to, icon, text, isOpen, active, badge }) => (
  <Link
    to={to}
    className={`
      relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group
      ${active
        ? "bg-[#FF6B00]/12 text-[#FF6B00] border border-[#FF6B00]/20"
        : "hover:bg-[#FF6B00]/8 hover:text-white/80 text-white/35 border border-transparent"
      }
      ${!isOpen && "justify-center"}
    `}
  >
    {active && (
      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#FF6B00] rounded-r-full" />
    )}
    <div className="relative shrink-0">
      {icon}
      {badge && (
        <span className="absolute -top-2 -right-2 bg-[#FF6B00] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm shadow-orange-900/40">
          {badge}
        </span>
      )}
    </div>
    {isOpen && <span className="text-sm font-medium whitespace-nowrap">{text}</span>}

    {!isOpen && (
      <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-[#161B22] border border-white/8 text-white/80 text-xs font-medium rounded-lg whitespace-nowrap
                      opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 shadow-xl shadow-black/40 z-50">
        {text}
        <span className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-[#161B22] border-l border-b border-white/8 rotate-45" />
      </div>
    )}
  </Link>
);

const SidebarSubItem = ({ to, icon, text, isOpen, active }) => (
  <Link
    to={to}
    className={`
      flex items-center gap-3 ml-6 pl-3 py-2 rounded-xl text-sm transition-all duration-200
      border-l-2
      ${active
        ? "text-[#FF6B00] border-[#FF6B00]/50 bg-[#FF6B00]/8"
        : "text-white/30 border-white/8 hover:bg-[#FF6B00]/8 hover:text-white/60 hover:border-[#FF6B00]/25"
      }
    `}
  >
    <span className="shrink-0">{icon}</span>
    {isOpen && <span className="whitespace-nowrap font-medium text-xs">{text}</span>}
  </Link>
);

export default Sidebar;