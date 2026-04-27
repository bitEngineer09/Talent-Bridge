import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getAllServicesApi } from "../../api/serivces.api";


const useServices = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const res = await getAllServicesApi();
      // console.log(res)
      return res.data;
    },
    onError: () => toast.error("Failed to fetch services"),
  });

  return {
    services: data,
    isLoading,
    error,
  };
};

export default useServices;
