import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateCivicIssueApi } from "../../api/civicIssue.api";

const useUpdateCivicIssue = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateCivicIssueApi(id, data),
    onSuccess: () => {
      toast.success("Issue updated");
      qc.invalidateQueries(["civic-issues"]);
    },
  });
};

export default useUpdateCivicIssue;