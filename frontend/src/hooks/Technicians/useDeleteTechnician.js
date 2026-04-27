import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteTechnicianApi } from "../../api/technician.api";

const useDeleteTechnician = () => {
    const queryClient = useQueryClient();

    const { mutate, isPending, error } = useMutation({
        mutationFn: deleteTechnicianApi,
        onSuccess: () => {
            toast.success("Technician deleted");
            queryClient.invalidateQueries({ queryKey: ["technicians"] });
        },
        onError: () => toast.error("Delete failed"),
    });

    return {
        deleteTechnician: mutate,
        isPending,
        error,
    };
};

export default useDeleteTechnician;