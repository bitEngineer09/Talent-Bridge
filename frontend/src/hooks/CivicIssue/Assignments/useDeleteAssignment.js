import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteAssignmentApi } from "../../../api/civicIssueAssignment.api";


const useDeleteAssignment = () => {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: deleteAssignmentApi,
        onSuccess: () => {
            toast.success("Assignment removed");
            qc.invalidateQueries(["assignments"]);
        },
    });
};

export default useDeleteAssignment;