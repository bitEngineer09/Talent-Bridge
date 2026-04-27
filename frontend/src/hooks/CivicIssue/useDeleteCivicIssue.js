import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteCivicIssueApi } from "../../api/civicIssue.api";

const useDeleteCivicIssue = () => {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: deleteCivicIssueApi,
        onSuccess: () => {
            toast.success("Issue deleted");
            qc.invalidateQueries(["civic-issues"]);
        },
    });
};

export default useDeleteCivicIssue;