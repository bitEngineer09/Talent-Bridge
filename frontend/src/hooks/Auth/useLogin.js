import { useMutation, useQueryClient } from "@tanstack/react-query";
import { loginApi, userInfoApi } from "../../api/auth.api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const useLogin = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: loginApi,

    onSuccess: async (response) => {
      localStorage.setItem("token", response.data.accessToken);

      // user fetch karo
      const res = await userInfoApi();
      const user = res.data;

      queryClient.invalidateQueries(["authUser"]);

      toast.success("Login successful");

      // ROLE BASED NAVIGATION
      if (user.role === "ADMIN") {
        navigate("/admin/services");
      } else if (user.role === "TECHNICIAN") {
        navigate("/technician/dashboard");
      } else {
        navigate("/");
      }
    },

    onError: (err) => {
      toast.error(err?.response?.data || "Login failed");
    }
  });
};

export default useLogin;