import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
    acceptAssignment,
    completeAssignment
} from "../../api/assignment.api";

const useUpdateAssignment = () => {
    const queryClient = useQueryClient();

    const accept = useMutation({
        mutationFn: acceptAssignment,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["myAssignments"] });
            queryClient.invalidateQueries({ queryKey: ["admin-bookings"] }); 
        }
    });

    const complete = useMutation({
        mutationFn: completeAssignment,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["myAssignments"] });
            queryClient.invalidateQueries({ queryKey: ["admin-bookings"] }); 
        }
    });

    return {
        acceptAssignment: accept.mutate,
        completeAssignment: complete.mutate
    };
};

export default useUpdateAssignment;