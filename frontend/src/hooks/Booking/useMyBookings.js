import { useQuery } from "@tanstack/react-query";
import { getMyBookingsApi } from "../../api/booking.api";


const useMyBookings = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ["myBookings"],
        queryFn: getMyBookingsApi,
    });

    return {
        bookings: data?.data?.data || [],
        isLoading,
        error,
    };
};

export default useMyBookings;