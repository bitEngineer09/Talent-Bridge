import { useQuery } from "@tanstack/react-query";
import { getTechniciansApi } from "../../api/technician.api";


const useTechnicians = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["technicians"],
    queryFn: async () => {
      const res = await getTechniciansApi();
      return res.data || [];
    },
  });

  return {
    technicians: data || [],
    isLoading,
    error,
  };
};

export default useTechnicians;