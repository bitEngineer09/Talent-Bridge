import { useQuery } from "@tanstack/react-query";
import { getMyAssignments } from "../../api/assignment.api";

const useMyAssignments = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ["myAssignments"],
        queryFn: getMyAssignments
    });

    return {
        assignments: data?.data?.data,
        isLoading,
        error
    };
};

export default useMyAssignments;