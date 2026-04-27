import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createServiceApi } from "../../api/admin.api";

const useCreateService = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createServiceApi,
        onSuccess: () => {
            toast.success("Service created successfully");
            queryClient.invalidateQueries(["services"]);
        },
        onError: (err) => {
            if (err.response?.status === 409) {
                toast.error("Service already exists");
            } else {
                toast.error("Creation failed");
            }
        },
    });
};

export default useCreateService;
