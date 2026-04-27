import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getAllCivicIssuesApi } from "../../api/civicIssue.api";


const useCivicIssues = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ["civic-issues"],
        queryFn: async () => {
            const res = await getAllCivicIssuesApi();
            return res.data?.data;
        },
        onError: () => toast.error("Failed to fetch civic issues"),
    });

    return {
        civicIssues: data,
        isLoading,
        error,
    };
};

export default useCivicIssues;