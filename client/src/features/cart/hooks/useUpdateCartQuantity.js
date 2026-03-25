import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCartItem } from "../../../services/cartService";

export function useUpdateCartQuantity() {
  const queryClient = useQueryClient();

  const { mutate: updateQuantity, isLoading: isUpdating } = useMutation({
    mutationFn: updateCartItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["CartProducts"] });
    },
  });
  return { updateQuantity, isUpdating };
}
