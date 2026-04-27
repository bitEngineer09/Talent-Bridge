import { useQuery } from "@tanstack/react-query";
import { getNewServicesApi } from "../../api/serivces.api";

const useNewServices = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ["newServices"],
        queryFn: async () => {
            const res = await getNewServicesApi();
            // console.log(res.data)
            return res?.data;
        },
        retry: false,
    });

    return {
        newServices: data?.data,
        isLoading,
        error,
    };
};

export default useNewServices;