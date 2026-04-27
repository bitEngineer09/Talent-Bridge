import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createAssignmentApi } from "../../api/assignment.api";



const useCreateAssignment = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createAssignmentApi,
    onSuccess: () => {
      toast.success("Technician assigned");
      qc.invalidateQueries(["assignments"]);
      qc.invalidateQueries(["bookings"]);
    },
  });
};

export default useCreateAssignment;