import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createAssignmentApi } from "../../../api/civicIssueAssignment.api";


const useCreateAssignment = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createAssignmentApi,
    onSuccess: () => {
      toast.success("Technician assigned");
      qc.invalidateQueries(["assignments"]);
      qc.invalidateQueries(["civic-issues"]);
    },
  });
};

export default useCreateAssignment;