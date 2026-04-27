import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createTechnicianApi } from "../../api/technician.api";

const useCreateTechnician = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: createTechnicianApi,
    onSuccess: () => {
      toast.success("Technician created");
      queryClient.invalidateQueries({ queryKey: ["technicians"] });
    },
    onError: () => toast.error("Failed to create technician"),
  });

  return {
    createTechnician: mutate,
    isPending,
    error,
  };
};

export default useCreateTechnician;