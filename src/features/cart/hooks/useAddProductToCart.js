import { useMutation, useQueryClient } from "@tanstack/react-query";

import { addToCart } from "../../../services/cartService";

export function useAddProductToCart() {
  const queryClient = useQueryClient();
  const { mutate: addProduct, isLoading: isAdding } = useMutation({
    mutationFn: addToCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["CartProducts"] });
    },
  });
  return { isAdding, addProduct };
}
