import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateTechnicianApi } from "../../api/technician.api";

const useUpdateTechnician = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: updateTechnicianApi,
    onSuccess: () => {
      toast.success("Technician updated");
      queryClient.invalidateQueries({ queryKey: ["technicians"] });
    },
    onError: () => toast.error("Update failed"),
  });

  return {
    updateTechnician: mutate,
    isPending,
    error,
  };
};

export default useUpdateTechnician;