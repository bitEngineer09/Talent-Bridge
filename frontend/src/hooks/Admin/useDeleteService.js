import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteServiceApi } from "../../api/admin.api";

const useDeleteService = () => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: deleteServiceApi,
        onSuccess: () => {
            toast.success("Service deleted successfully");
            queryClient.invalidateQueries(["services"]);
        },
        onError: () => toast.error("Delete failed"),
    });

    return mutation;
};

export default useDeleteService;
