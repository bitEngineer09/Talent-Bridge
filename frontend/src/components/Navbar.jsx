import React, { useContext, useState } from "react";
import { MapPin, Search, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { LocationContext } from "../context/LocationContext";
import useAuth from "../hooks/Auth/useAuth";
import pencil from "../assets/pencil.png";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { address, setAddress } = useContext(LocationContext);
  const { currentUser } = useAuth();
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const handleLocationClick = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
          );
          const data = await res.json();
          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            data.address.state;
          const country = data.address.country;
          setAddress(`${city}, ${country}`);
          window.open(`https://www.google.com/maps?q=${lat},${lng}`, "_blank");
        } catch (error) {
          console.error(error);
          setAddress("Location found");
        }
      },
      () => alert("Location access denied")
    );
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;

    const query = `?search=${search.trim()}`;

    if (location.pathname === "/services") {
      // same page pe ho to manually URL update karo
      window.history.pushState({}, "", `/services${query}`);
      window.dispatchEvent(new PopStateEvent("popstate"));
    } else {
      navigate(`/services${query}`);
    }

    console.log("Navbar search triggered");
  };

  return (
    <nav className="w-full px-4 sm:px-6 md:px-8 py-3 flex items-center justify-between gap-4
                    bg-[#0D1117] border-b border-white/5 shrink-0 shadow-sm shadow-black/20">

      {/* Logo */}
      <div
        className="flex items-center gap-2.5 cursor-pointer shrink-0 group"
        onClick={() => navigate("/")}
      >
        <div className="w-8 h-8 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center shrink-0
                        group-hover:bg-[#FF6B00]/20 transition-colors duration-200">
          <img src={pencil} alt="logo" className="w-4.5 h-4.5 object-contain" />
        </div>
        <span className="font-bold text-white text-base sm:text-lg tracking-tight hidden sm:block">
          Talent <span className="text-[#FF6B00]">Bridge</span>
        </span>
      </div>

      {/* Center — Search bar (desktop) */}
      <form
        onSubmit={handleSearch}
        className="hidden md:flex flex-1 max-w-sm mx-6"
      >
        <div className="flex items-center gap-2 w-full bg-[#161B22] border border-white/10 hover:border-[#FF6B00]/30
                        rounded-xl px-3 py-2 transition-colors duration-200 group">
          <Search size={14} className="text-white/25 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for a service..."
            className="flex-1 bg-transparent text-white/70 placeholder-white/25 text-sm focus:outline-none cursor-pointer"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
            >
              <X size={13} className="text-white/25 hover:text-white/50 transition-colors" />
            </button>
          )}
        </div>
      </form>

      {/* Right side */}
      <div className="flex items-center gap-2.5 shrink-0">

        {/* Search icon — mobile */}
        <button
          onClick={() => setSearchOpen((p) => !p)}
          className="md:hidden w-9 h-9 flex items-center justify-center bg-white/5 border border-white/8
                     rounded-xl hover:bg-[#FF6B00]/10 hover:border-[#FF6B00]/25 transition-all duration-200"
        >
          <Search size={15} className="text-white/50" />
        </button>

        {/* Location — desktop */}
        <div onClick={handleLocationClick} className="relative cursor-pointer hidden sm:block">
          <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#FF6B00]/60 pointer-events-none" />
          <input
            type="text"
            placeholder="Location"
            value={address}
            readOnly
            className="w-36 bg-white/4 text-white/60 placeholder-white/25 text-sm rounded-xl py-2.5 pl-10 pr-3
                       border border-white/8 hover:border-[#FF6B00]/30 focus:outline-none focus:border-[#FF6B00]/50
                       focus:ring-2 focus:ring-[#FF6B00]/10 transition-all duration-200 cursor-pointer"
          />
        </div>

        {/* Location — mobile icon */}
        <button
          onClick={handleLocationClick}
          className="sm:hidden w-9 h-9 flex items-center justify-center bg-white/5 border border-white/8
                     rounded-xl hover:bg-[#FF6B00]/10 hover:border-[#FF6B00]/25 transition-all duration-200"
        >
          <MapPin size={15} className="text-[#FF6B00]/60" />
        </button>

        {/* Profile avatar */}
        {currentUser && (
          <button
            onClick={() => navigate("/dashboard/profile")}
            className="w-9 h-9 rounded-xl bg-[#FF6B00] border-2 border-[#FF6B00]/30 flex items-center justify-center
                       text-white text-sm font-bold cursor-pointer hover:bg-[#FF8C35] hover:scale-105
                       transition-all duration-200 select-none shrink-0 shadow-sm shadow-orange-900/40"
          >
            {currentUser?.name?.charAt(0).toUpperCase()}
          </button>
        )}
      </div>

      {/* Mobile search dropdown */}
      {searchOpen && (
        <div className="absolute top-[57px] left-0 right-0 z-50 px-4 py-3 bg-[#0D1117] border-b border-white/5 md:hidden">
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-2 bg-[#161B22] border border-white/10 rounded-xl px-3 py-2.5"
          >
            <Search size={14} className="text-white/25 shrink-0" />
            <input
              autoFocus
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for a service..."
              className="flex-1 bg-transparent text-white/70 placeholder-white/25 text-sm focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
              >
                <X size={13} className="text-white/25" />
              </button>
            )}
          </form>
        </div>
      )
      }
    </nav >
  );
};

export default Navbar;