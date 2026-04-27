import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createBookingApi } from "../../api/booking.api";

const useCreateBooking = () => {
    const queryClient = useQueryClient();

    const { mutate, isPending, error } = useMutation({
        mutationFn: createBookingApi,

        onSuccess: () => {
            toast.success("Booking successful");
            queryClient.invalidateQueries({ queryKey: ["bookings"] });
            queryClient.invalidateQueries({ queryKey: ["cart"] });
        },

        onError: (err) => {
            toast.error(
                err?.response?.data?.message || "Booking failed"
            );
        },
    });

    return {
        createBooking: mutate,
        isPending,
        error,
    };
};

export default useCreateBooking;