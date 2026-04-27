import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createCivicIssueApi } from "../../api/civicIssue.api";

const useCreateCivicIssue = () => {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: createCivicIssueApi,
        onSuccess: () => {
            toast.success("Issue reported successfully");
            qc.invalidateQueries(["civic-issues"]);
        },
        onError: () => toast.error("Failed to create issue"),
    });
};

export default useCreateCivicIssue;