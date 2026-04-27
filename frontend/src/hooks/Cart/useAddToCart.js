import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { addToCartApi } from "../../api/cart.api";

const useAddToCart = () => {
    const queryClient = useQueryClient();

    const { mutate, isPending, error } = useMutation({
        mutationFn: addToCartApi,
        onSuccess: () => {
            toast.success("Added to cart.");
            queryClient.invalidateQueries({ queryKey: ["cart"] });
        },
        onError: () => {
            toast.error("Failed to add to cart");
        },
    });

    return {
        addToCart: mutate,
        isPending,
        error,
    };
};

export default useAddToCart;