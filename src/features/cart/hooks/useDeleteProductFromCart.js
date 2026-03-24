import { useMutation, useQueryClient } from "@tanstack/react-query";

import { removeFromCart } from "../../../services/cartService";
export function useDeleteProductFromCart() {
  const queryClient = useQueryClient();

  const { mutate: deleteProduct, isLoading: isDeleting } = useMutation({
    mutationFn: removeFromCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["CartProducts"] });
    },
  });

  return { isDeleting, deleteProduct };
}
