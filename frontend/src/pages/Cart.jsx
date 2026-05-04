import { useState } from "react";
import { useNavigate } from "react-router-dom";
import emptyCart from "../assets/shopping.png";
import ConfirmModal from "../pages/ConfirmModel";
import { ShoppingCart, Trash2, Tag, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import useCart from "../hooks/Cart/useCart";
import PageLoader from "../components/Loader/PageLoader";
import useDeleteCartItem from "../hooks/Cart/useDeleteCartItem";

export const Cart = () => {
  const { cart: cartItem, isLoading } = useCart();
  const { deleteCartItem, isPending: isDeleting } = useDeleteCartItem();
  const navigate = useNavigate();

  const [openConfirm, setOpenConfirm] = useState(false);
  const [actionType, setActionType] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  if (isLoading) return <div><PageLoader /></div>;

  if (!cartItem || cartItem.length === 0) {
    return (
      <div className="min-h-screen bg-[#0D1117] flex flex-col justify-center items-center p-6">
        <div className="bg-[#161B22] border border-white/5 rounded-3xl shadow-xl shadow-black/30 p-10 text-center max-w-sm w-full">
          <div className="w-16 h-16 rounded-2xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center mx-auto mb-4">
            <ShoppingCart size={26} className="text-[#FF6B00]/50" />
          </div>
          <h3 className="text-lg font-bold text-white/80 mb-1">Your cart is empty</h3>
          <p className="text-sm text-white/35 mb-5">Looks like you haven't added any services yet.</p>
          <img src={emptyCart} alt="Empty Cart" className="w-36 h-36 object-contain mx-auto mb-6 opacity-40" />
          <button
            onClick={() => navigate("/services")}
            className="w-full bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-[0.98] text-white font-bold py-3 rounded-2xl
                       transition-all duration-200 shadow-md shadow-orange-900/30 flex items-center justify-center gap-2"
          >
            Browse Services <ArrowRight size={15} />
          </button>
        </div>
      </div>
    );
  }

  const totalAmount = cartItem.reduce((total, item) => total + item.price, 0);

  return (
    <div className="min-h-screen bg-[#0D1117] py-8 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1">Review</p>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Your Cart</h2>
            <span className="text-xs text-white/35 bg-white/5 border border-white/8 px-2.5 py-1 rounded-full font-medium">
              {cartItem.length} service{cartItem.length > 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* Cart Items */}
        <div className="space-y-3 mb-5">
          {cartItem.map((item) => (
            <div
              key={item.cartItemId}
              className="bg-[#161B22] border border-white/5 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4
                         hover:border-[#FF6B00]/20 hover:shadow-lg hover:shadow-black/30 transition-all duration-200 group"
            >
              {/* Image */}
              <div className="overflow-hidden rounded-xl shrink-0">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full sm:w-24 h-40 sm:h-24 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-white/80 text-base group-hover:text-[#FF6B00] transition-colors line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-xs text-white/30 mt-1 leading-relaxed line-clamp-3">
                  {item.description?.length > 180 ? item.description.slice(0, 180).trimEnd() + "…" : item.description}
                </p>
                <div className="flex items-center gap-3 mt-2.5 flex-wrap">
                  <span className="text-[#FF6B00] font-extrabold text-base tabular-nums">₹{item.price}</span>
                </div>
                <button
                  onClick={() => navigate(`/service/${item.serviceId}`)}
                  className="mt-3 flex items-center gap-1.5 text-xs text-[#FF6B00] hover:text-[#FF8C35] bg-[#FF6B00]/10 hover:bg-[#FF6B00]/20
                             border border-[#FF6B00]/20 hover:border-[#FF6B00]/35 px-3 py-1.5 rounded-xl font-semibold
                             transition-all duration-150 active:scale-95"
                >
                  View Details <ArrowRight size={11} />
                </button>
              </div>

              {/* Remove */}
              <button
                onClick={() => { setSelectedId(item.cartItemId); setActionType("REMOVE"); setOpenConfirm(true); }}
                className="flex items-center gap-1.5 text-xs text-white/30 hover:text-red-400 bg-white/4 hover:bg-red-400/10
                           border border-white/6 hover:border-red-400/20 px-3 py-2 rounded-xl font-semibold
                           transition-all duration-150 active:scale-95 self-end sm:self-start shrink-0"
              >
                <Trash2 size={12} /> Remove
              </button>
            </div>
          ))}
        </div>

        {/* Trust row */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { icon: <ShieldCheck size={14} className="text-emerald-400" />, text: "Secure Checkout", bg: "bg-emerald-400/8 border-emerald-400/15" },
            { icon: <Tag size={14} className="text-[#FF6B00]" />, text: "Best Price", bg: "bg-[#FF6B00]/8 border-[#FF6B00]/15" },
            { icon: <Zap size={14} className="text-amber-400" />, text: "Fast Booking", bg: "bg-amber-400/8 border-amber-400/15" },
          ].map(({ icon, text, bg }) => (
            <div key={text} className={`flex flex-col items-center gap-1.5 bg-[#161B22] border ${bg} rounded-2xl py-3 px-2 text-center`}>
              {icon}
              <p className="text-[11px] text-white/35 font-medium leading-tight">{text}</p>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-[#161B22] border border-white/5 rounded-2xl shadow-sm p-5 sm:p-6">
          <p className="text-sm font-bold text-white/80 mb-4 pb-3 border-b border-white/5">Order Summary</p>

          <div className="space-y-3 mb-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-white/35">Services ({cartItem.length})</span>
              <span className="text-sm font-semibold text-white/70 tabular-nums">₹{totalAmount}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-white/35">Platform Fee</span>
              <span className="text-sm font-semibold text-emerald-400">FREE</span>
            </div>
          </div>

          <div className="flex justify-between items-center py-4 border-t border-white/5 mb-5">
            <span className="text-base font-extrabold text-white/80">Total Payable</span>
            <span className="text-xl font-extrabold text-[#FF6B00] tabular-nums">₹{totalAmount}</span>
          </div>

          <button
            onClick={() => { setActionType("BOOKING"); setOpenConfirm(true); }}
            className="w-full bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-[0.98] text-white font-bold py-3.5 rounded-2xl
                       flex items-center justify-center gap-2 transition-all duration-200
                       shadow-md shadow-orange-900/30 cursor-pointer text-sm"
          >
            Proceed to Checkout <ArrowRight size={15} />
          </button>

          <p className="text-center text-xs text-white/20 mt-3 flex items-center justify-center gap-1">
            <ShieldCheck size={11} /> 100% secure · Cancel anytime
          </p>
        </div>
      </div>

      <ConfirmModal
        isOpen={openConfirm}
        title={actionType === "REMOVE" ? "Remove Service?" : "Confirm Booking?"}
        message={actionType === "REMOVE" ? "This service will be removed from your cart." : "Are you sure you want to confirm this booking?"}
        confirmText={actionType === "REMOVE" ? "Yes, Remove" : "Yes, Confirm"}
        onCancel={() => { setOpenConfirm(false); setSelectedId(null); setActionType(null); }}
        onConfirm={() => {
          if (actionType === "REMOVE") deleteCartItem(selectedId);
          if (actionType === "BOOKING") navigate("/booking-details");
          setOpenConfirm(false); setSelectedId(null); setActionType(null);
        }}
      />
    </div>
  );
};

export default Cart;