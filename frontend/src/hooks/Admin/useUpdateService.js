import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateServiceApi } from "../../api/admin.api";

const useUpdateService = () => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: updateServiceApi,
        onSuccess: () => {
            toast.success("Service updated successfully");
            queryClient.invalidateQueries(["services"]);
        },
        onError: () => toast.error("Update failed"),
    });

    return mutation;
};

export default useUpdateService;
