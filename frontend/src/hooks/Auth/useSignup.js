import { useMutation } from "@tanstack/react-query";
import { signupApi } from "../../api/auth.api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const useSignup = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (data) => {
      const res = await signupApi(data);
      return res.data;
    },

    onSuccess: () => {
      toast.success("Signup successful 🎉");
      navigate("/");
    },

    onError: (err) => {
      toast.error(err?.response?.data || "Signup failed");
    },
  });
};

export default useSignup;
