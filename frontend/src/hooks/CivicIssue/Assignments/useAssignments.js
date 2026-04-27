import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getAssignmentsApi } from "../../../api/civicIssueAssignment.api";


const useAssignments = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["assignments"],
    queryFn: async () => {
      const res = await getAssignmentsApi();
      return res.data?.data;
    },
    onError: () => toast.error("Failed to fetch assignments"),
  });

  return {
    assignments: data,
    isLoading,
    error,
  };
};

export default useAssignments;