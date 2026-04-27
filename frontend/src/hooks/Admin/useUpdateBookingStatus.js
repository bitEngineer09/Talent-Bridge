import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateBookingStatusApi } from "../../api/admin.api";


const useUpdateBookingStatus = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: updateBookingStatusApi,
    onSuccess: () => {
      toast.success("Booking status updated");
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
    },
    onError: () => {
      toast.error("Failed to update booking");
    },
  });

  return {
    updateBookingStatus: mutate,
    isPending,
    error,
  };
};

export default useUpdateBookingStatus;