import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { logoutApi } from "../../api/auth.api";

const useLogout = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: logoutApi,

        onSuccess: () => {
            // Clear React Query cache
            queryClient.clear();

            // Remove access token
            localStorage.removeItem("token");

            toast.success("Logged out successfully");

            navigate("/auth");
        },

        onError: () => {
            toast.error("Logout failed");
        },
    });
};

export default useLogout;
