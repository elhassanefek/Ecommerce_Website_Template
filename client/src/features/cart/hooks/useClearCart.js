import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clearCart } from "../../../services/cartService";

export function useClearCart() {
  const queryClient = useQueryClient();
  const { mutate: clearAll, isLoading: isClearing } = useMutation({
    mutationFn: clearCart,
    onSuccess: () => {
      queryClient.invalidateQueries(["CartProducts"]);
    },
  });
  return { clearAll, isClearing };
}
