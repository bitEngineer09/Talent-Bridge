import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteBookingApi } from "../../api/admin.api";


const useDeleteBooking = () => {
    const queryClient = useQueryClient();

    const { mutate, isPending, error } = useMutation({
        mutationFn: deleteBookingApi,
        onSuccess: () => {
            toast.success("Booking deleted");
            queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
        },
        onError: () => {
            toast.error("Failed to delete booking");
        },
    });

    return {
        deleteBooking: mutate,
        isPending,
        error,
    };
};

export default useDeleteBooking;