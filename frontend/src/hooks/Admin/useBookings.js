import { useQuery } from "@tanstack/react-query";
import { getAllBookingsApi } from "../../api/admin.api";



const useBookings = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-bookings"],
    queryFn: async () => {
      const res = await getAllBookingsApi();
      return res.data || [];
    },
  });

  return {
    bookings: data || [],
    isLoading,
    error,
  };
};

export default useBookings;