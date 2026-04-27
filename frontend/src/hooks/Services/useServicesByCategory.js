import { useQuery } from "@tanstack/react-query";
import { getServicesByCategory } from "../../api/serivces.api";

const useServicesByCategory = (category) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["services", category],
    queryFn: async () => {
      const res = await getServicesByCategory(category);
      return res.data?.data || []; // ALWAYS return array
    },
    enabled: !!category,
    retry: false,
  });

  return {
    services: data || [],  // double safety
    isLoading,
    error,
  };
};

export default useServicesByCategory;