import { useQuery } from "@tanstack/react-query";
import { getCartApi } from "../../api/cart.api";

const useCart = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await getCartApi();
      return res.data || [];
    },
  });

  return {
    cart: data || [],
    isLoading,
    error,
  };
};

export default useCart;