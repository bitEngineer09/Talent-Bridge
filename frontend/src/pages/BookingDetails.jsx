import { useState, useContext } from "react";
import { LocationContext } from "../context/LocationContext";
import { useNavigate } from "react-router-dom";
import { MapPin, CreditCard, Banknote, ShieldCheck, ArrowRight, X, CheckCircle2, AlertCircle, Zap } from "lucide-react";
import useCart from "../hooks/Cart/useCart";
import PageLoader from "../components/Loader/PageLoader";
import useCreateBooking from "../hooks/Booking/useCreateBooking";
import useRazorpayPayment from "../hooks/Payment/useRazorpayPayment";

// ── Confirmation Modal (COD only) ───────────────────────────────────────────
const ConfirmModal = ({ isOpen, onClose, onConfirm, totalAmount, isPending }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(4px)" }}
    >
      <div className="bg-[#161B22] border border-white/8 w-full max-w-sm rounded-2xl shadow-2xl shadow-black/50 overflow-hidden animate-slide-up">

        {/* Top accent */}
        <div className="h-1 w-full bg-gradient-to-r from-[#FF6B00] via-[#FF8C35] to-amber-400" />

        {/* Header */}
        <div className="px-5 pt-5 pb-3 flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center">
              <AlertCircle size={18} className="text-[#FF6B00]" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white/80 leading-tight">Confirm Booking</h3>
              <p className="text-[11px] text-white/35 mt-0.5">Please review before proceeding</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/25 hover:text-white/60 transition-colors p-1 rounded-lg hover:bg-white/5"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mx-5 border-t border-dashed border-white/8" />

        {/* Summary */}
        <div className="px-5 py-4 space-y-3">
          <div className="bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-xl p-3.5 flex items-center justify-between">
            <span className="text-xs text-white/40 font-medium">Total Payable</span>
            <span className="text-xl font-extrabold text-[#FF6B00] tracking-tight">₹{totalAmount}</span>
          </div>

          <div className="bg-white/4 border border-white/8 rounded-xl p-3.5 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center shadow-sm">
              <Banknote size={16} className="text-emerald-400" />
            </div>
            <div>
              <p className="text-[10px] text-white/30 font-medium uppercase tracking-wider">Payment via</p>
              <p className="text-sm font-bold text-white/70 leading-tight">Cash on Delivery</p>
            </div>
            <CheckCircle2 size={14} className="text-emerald-400 ml-auto" />
          </div>

          <p className="text-[11px] text-white/35 bg-amber-400/8 border border-amber-400/15 rounded-xl px-3 py-2 leading-relaxed">
            💵 Please keep <span className="font-bold text-amber-400">₹{totalAmount}</span> ready in cash at the time of delivery.
          </p>
        </div>

        {/* Actions */}
        <div className="px-5 pb-5 flex gap-2.5">
          <button
            onClick={onClose}
            disabled={isPending}
            className="flex-1 py-3 rounded-xl border border-white/8 text-sm font-bold text-white/40
                       hover:bg-white/5 hover:text-white/60 transition-all duration-200 disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isPending}
            className="flex-1 py-3 rounded-xl bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-[0.98]
                       text-white text-sm font-bold transition-all duration-200 shadow-md shadow-orange-900/30
                       disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {isPending ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing…
              </>
            ) : (
              <>Confirm & Book <ArrowRight size={13} /></>
            )}
          </button>
        </div>

        <div className="pb-4 flex items-center justify-center gap-1 text-[10px] text-white/20">
          <ShieldCheck size={10} /> 100% secure · No hidden charges
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-slide-up { animation: slide-up 0.22s ease-out both; }
      `}</style>
    </div>
  );
};

// ── Main Component ──────────────────────────────────────────────────────────
const BookingDetails = () => {
  const navigate = useNavigate();
  const { address, setAddress } = useContext(LocationContext);
  const { createBooking, isPending } = useCreateBooking();
  const { cart: cartItem, isLoading } = useCart();

  const [step, setStep] = useState(1);
  const [payment, setPayment] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const totalAmount = cartItem?.reduce((t, i) => t + i.price, 0) || 0;

  // ✅ Pass createBooking and address to the hook
  const { startPayment } = useRazorpayPayment(
    ({ address: addr, notes, paymentMethod, paymentId }) => {
      createBooking(
        { address: addr, notes, paymentMethod, paymentId },
        {
          onSuccess: () => navigate("/dashboard/booked-services"),
        }
      );
    },
    address
  );

  const handlePayClick = () => {
    if (payment === "ONLINE") {
      // Razorpay handles payment + booking inside handler
      startPayment(totalAmount);
    } else {
      // COD — show confirmation modal
      setShowConfirmModal(true);
    }
  };

  const handleCODBooking = () => {
    createBooking(
      { address, notes: "", paymentMethod: "COD" },
      {
        onSuccess: () => {
          setShowConfirmModal(false);
          navigate("/dashboard/booked-services");
        },
      }
    );
  };

  const inputClass = `w-full bg-white/5 border border-white/8 rounded-xl p-3 text-white/70
    placeholder-white/25 focus:outline-none focus:border-[#FF6B00]/50 focus:ring-1
    focus:ring-[#FF6B00]/15 transition-all duration-200 text-sm`;

  if (isLoading) return <PageLoader />;

  return (
    <>
      {/* COD Confirmation Modal */}
      <ConfirmModal
        isOpen={showConfirmModal}
        onClose={() => !isPending && setShowConfirmModal(false)}
        onConfirm={handleCODBooking}
        totalAmount={totalAmount}
        isPending={isPending}
      />

      <div className="min-h-screen bg-[#0D1117] p-4 sm:p-6 pb-12">
        <div className="max-w-xl mx-auto">

          {/* Header */}
          <div className="mb-6">
            <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1">Checkout</p>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              {step === 1 ? "Delivery Address" : "Payment"}
            </h2>

            {/* Step progress */}
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1.5">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold
                  ${step >= 1 ? "bg-[#FF6B00] text-white" : "bg-white/8 text-white/25"}`}>1</div>
                <span className="text-xs text-white/35 font-medium">Address</span>
              </div>
              <div className={`flex-1 h-0.5 rounded-full ${step === 2 ? "bg-[#FF6B00]" : "bg-white/8"}`} />
              <div className="flex items-center gap-1.5">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold
                  ${step === 2 ? "bg-[#FF6B00] text-white" : "bg-white/8 text-white/25"}`}>2</div>
                <span className="text-xs text-white/35 font-medium">Payment</span>
              </div>
            </div>
          </div>

          {/* Main Card */}
          <div className="bg-[#161B22] border border-white/5 rounded-2xl shadow-sm p-5 sm:p-6">

            {/* ── Step 1 — Address ── */}
            {step === 1 && (
              <>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={15} className="text-[#FF6B00]" />
                  <label className="text-sm font-semibold text-white/70">Your Address</label>
                </div>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House no, street, city, pincode…"
                  className={`${inputClass} min-h-30 resize-none`}
                />
                <button
                  disabled={!address}
                  onClick={() => setStep(2)}
                  className="w-full mt-4 bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-[0.98] text-white py-3 rounded-xl
                             font-bold text-sm transition-all duration-200 shadow-md shadow-orange-900/30
                             disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Continue to Payment <ArrowRight size={14} />
                </button>
              </>
            )}

            {/* ── Step 2 — Payment ── */}
            {step === 2 && (
              <>
                {/* Address pill */}
                <div className="bg-[#FF6B00]/8 border border-[#FF6B00]/15 rounded-xl p-3 mb-5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2 min-w-0">
                    <MapPin size={13} className="text-[#FF6B00] shrink-0 mt-0.5" />
                    <p className="text-xs text-white/40 leading-relaxed wrap-break-word">{address}</p>
                  </div>
                  <button
                    onClick={() => setStep(1)}
                    className="text-xs text-[#FF6B00] hover:text-[#FF8C35] font-semibold shrink-0 transition-colors"
                  >
                    Change
                  </button>
                </div>

                {/* Payment methods */}
                <p className="text-xs font-bold text-white/40 uppercase tracking-wider mb-3">
                  Select Payment Method
                </p>
                <div className="space-y-2.5">
                  {[
                    {
                      value: "COD",
                      label: "Cash on Delivery",
                      sub: "Pay when service is delivered",
                      icon: <Banknote size={15} className="text-emerald-400" />,
                    },
                    {
                      value: "ONLINE",
                      label: "Pay Online",
                      sub: "UPI, Cards, Netbanking via Razorpay",
                      icon: <CreditCard size={15} className="text-[#FF6B00]" />,
                      badge: (
                        <span className="ml-auto flex items-center gap-1 text-[10px] font-bold text-[#FF6B00] bg-[#FF6B00]/10 border border-[#FF6B00]/20 px-2 py-0.5 rounded-full">
                          <Zap size={9} /> Razorpay
                        </span>
                      ),
                    },
                  ].map(({ value, label, sub, icon, badge }) => (
                    <label
                      key={value}
                      className={`flex items-center gap-3 p-3.5 border rounded-xl cursor-pointer transition-all duration-200
                        ${payment === value
                          ? "border-[#FF6B00]/40 bg-[#FF6B00]/8 shadow-sm shadow-orange-900/20"
                          : "border-white/8 bg-white/3 hover:border-[#FF6B00]/20 hover:bg-white/5"}`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={value}
                        onChange={() => setPayment(value)}
                        className="w-4 h-4 accent-[#FF6B00]"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          {icon}
                          <span className="text-sm font-semibold text-white/70">{label}</span>
                          {badge}
                        </div>
                        <p className="text-xs text-white/30 mt-0.5 ml-6">{sub}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {/* Razorpay info note */}
                {payment === "ONLINE" && (
                  <div className="mt-3 bg-[#FF6B00]/8 border border-[#FF6B00]/15 rounded-xl px-3.5 py-3 flex items-start gap-2">
                    <Zap size={13} className="text-[#FF6B00] shrink-0 mt-0.5" />
                    <p className="text-[11px] text-white/40 leading-relaxed">
                      Clicking <span className="font-bold text-white/60">Pay ₹{totalAmount}</span> will open the Razorpay secure checkout. You can pay via UPI, Debit/Credit Card, or Netbanking.
                    </p>
                  </div>
                )}

                <button
                  disabled={!payment}
                  onClick={handlePayClick}
                  className="w-full mt-6 bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-[0.98] text-white py-3.5 rounded-xl
                             font-bold text-sm transition-all duration-200 shadow-md shadow-orange-900/30
                             disabled:opacity-40 disabled:cursor-not-allowed
                             flex items-center justify-center gap-2"
                >
                  {payment === "ONLINE" ? (
                    <><Zap size={14} /> Pay ₹{totalAmount} via Razorpay</>
                  ) : (
                    <>Confirm Booking <ArrowRight size={14} /></>
                  )}
                </button>

                <p className="text-center text-[11px] text-white/20 mt-3 flex items-center justify-center gap-1">
                  <ShieldCheck size={10} /> 100% secure · No hidden charges
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingDetails;