import { useQuery } from "@tanstack/react-query";
import { getServiceById } from "../../api/serivces.api";


const useServiceById = (id) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["service", id],
    queryFn: async () => {
      const res = await getServiceById(id);
      console.log(res)
      return res.data?.data; // ApiResponse wrapper handling
    },
    enabled: !!id,
    retry: false,
  });

  return {
    service: data,
    isLoading,
    error,
  };
};

export default useServiceById;