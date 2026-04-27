import { useNavigate } from "react-router-dom";
import PageLoader from "../components/Loader/PageLoader";
import useMyBookings from "../hooks/Booking/useMyBookings";
import { CalendarDays, MapPin, Wallet, ShoppingBag, Phone, User } from "lucide-react";

const BookedServices = () => {
  const { bookings: bookedServices, isLoading } = useMyBookings();
  const navigate = useNavigate();

  if (isLoading) return <PageLoader />;

  if (bookedServices?.length === 0) {
    return (
      <div className="min-h-screen bg-[#0D1117] flex items-center justify-center p-6">
        <div className="bg-[#161B22] border border-white/5 rounded-3xl shadow-xl shadow-black/30 p-10 text-center max-w-sm w-full">
          <div className="w-16 h-16 rounded-2xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center mx-auto mb-4">
            <ShoppingBag size={26} className="text-[#FF6B00]/40" />
          </div>
          <h3 className="text-lg font-bold text-white/70 mb-1">No bookings yet!</h3>
          <p className="text-sm text-white/30">Your booked services will appear here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D1117] p-4 sm:p-6 pb-12">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1">History</p>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Booked Services</h2>
            <span className="text-xs text-white/35 bg-white/5 border border-white/8 px-2.5 py-1 rounded-full font-medium">
              {bookedServices?.length} booking{bookedServices?.length > 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          {bookedServices?.map((booking) => (
            <div
              key={booking.id}
              className="bg-[#161B22] border border-white/5 rounded-2xl p-4 sm:p-5 shadow-sm hover:border-[#FF6B00]/20 hover:shadow-lg hover:shadow-black/30 transition-all duration-300 group"
            >
              {/* Date & Address & Status */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 pb-3 border-b border-white/5">
                <div className="flex items-center gap-1.5 text-xs text-white/30">
                  <CalendarDays size={12} className="text-[#FF6B00]/60 shrink-0" />
                  <span>{new Date(booking.bookingDate).toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-1.5 text-xs text-white/30">
                    <MapPin size={12} className="text-[#FF6B00]/60 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{booking.address}</span>
                  </div>

                  {/* Status Badge */}
                  <span className={`shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                    booking.bookingStatus === "COMPLETED"
                      ? "bg-emerald-400/10 border-emerald-400/20 text-emerald-400"
                      : booking.bookingStatus === "CANCELLED"
                      ? "bg-red-400/10 border-red-400/20 text-red-400"
                      : booking.bookingStatus === "IN_PROGRESS"
                      ? "bg-violet-400/10 border-violet-400/20 text-violet-400"
                      : booking.bookingStatus === "ASSIGNED"
                      ? "bg-blue-400/10 border-blue-400/20 text-blue-400"
                      : "bg-amber-400/10 border-amber-400/20 text-amber-400"
                  }`}>
                    {booking.bookingStatus ?? "Pending"}
                  </span>
                </div>
              </div>

              {/* Services */}
              <div className="divide-y divide-white/5">
                {booking.services?.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => navigate("/service/" + s.id)}
                    className="flex flex-col sm:flex-row gap-3 items-start sm:items-center py-3 first:pt-0 last:pb-0 hover:bg-white/4 rounded-xl px-2 -mx-2 transition-all duration-200 cursor-pointer"
                  >
                    {/* Service Image */}
                    <div className="overflow-hidden rounded-xl shrink-0">
                      <img
                        src={s.imageUrls?.[0] ?? s.imageUrls}
                        className="w-full sm:w-16 h-32 sm:h-16 object-cover group-hover:scale-105 transition-transform duration-300 rounded-xl"
                        alt={s.name}
                      />
                    </div>

                    {/* Service Details */}
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-white/80 line-clamp-1">{s.name}</p>
                      <p className="text-xs text-white/30 mt-0.5 line-clamp-1">{s.description}</p>

                      {/* Technician info */}
                      {s.technicianName ? (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-3 mt-2 pt-2 border-t border-white/5 flex-wrap"
                        >
                          <div className="flex items-center gap-1.5">
                            <div className="w-5 h-5 rounded-full bg-[#FF6B00]/15 border border-[#FF6B00]/25 flex items-center justify-center shrink-0">
                              <span className="text-[9px] font-extrabold text-[#FF6B00]">
                                {s.technicianName.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <span className="text-[11px] font-bold text-[#FF6B00]">{s.technicianName}</span>
                          </div>

                          {s.technicianPhone && (
                            <a
                              href={"tel:" + s.technicianPhone}
                              className="flex items-center gap-1 text-[11px] font-semibold text-white/30 hover:text-[#FF6B00] transition-colors bg-white/4 border border-white/8 px-2 py-0.5 rounded-full"
                            >
                              <Phone size={9} className="shrink-0" />
                              {s.technicianPhone}
                            </a>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-white/5">
                          <User size={10} className="text-white/20 shrink-0" />
                          <span className="text-[10px] text-white/20 font-medium italic">Technician not assigned yet</span>
                        </div>
                      )}
                    </div>

                    {/* Price */}
                    <span className="font-extrabold text-sm text-[#FF6B00] tabular-nums self-end sm:self-auto shrink-0">
                      ₹{s.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mt-4 pt-4 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <Wallet size={13} className="text-[#FF6B00]/60" />
                  <span className="text-xs text-white/30">Payment:</span>
                  <span className="text-xs font-bold text-white/50 bg-white/5 border border-white/8 px-2.5 py-1 rounded-full">
                    {booking.paymentMethod}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-white/30">Total:</span>
                  <span className="text-base font-extrabold text-[#FF6B00] tabular-nums">₹{booking.totalAmount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookedServices;