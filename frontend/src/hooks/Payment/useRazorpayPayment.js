import { createOrderApi } from "../../api/payment.api";


const useRazorpayPayment = (createBooking, address) => {

  const startPayment = async (amount) => {

    const { data } = await createOrderApi(amount);

    const options = {
      key: "rzp_test_RMCqASn2QnISRR",
      amount: data.amount,
      currency: "INR",
      name: "Talent Bridge",
      description: "Service Booking",
      order_id: data.id,

      // ⭐ PAYMENT SUCCESS YAHAN HANDLE HOGA
      handler: function (response) {

        createBooking({
          address: address,
          notes: "",
          paymentMethod: "ONLINE",
          paymentId: response.razorpay_payment_id
        });

      },

      theme: {
        color: "#FF6B00"
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return { startPayment };
};

export default useRazorpayPayment;