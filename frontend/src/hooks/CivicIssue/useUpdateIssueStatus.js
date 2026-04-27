import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateCivicIssueStatusApi } from "../../api/civicIssue.api";

const useUpdateIssueStatus = () => {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: ({ id, status }) =>
            updateCivicIssueStatusApi(id, status),
        onSuccess: () => {
            toast.success("Status updated");
            qc.invalidateQueries(["civic-issues"]);
        },
    });
};

export default useUpdateIssueStatus;