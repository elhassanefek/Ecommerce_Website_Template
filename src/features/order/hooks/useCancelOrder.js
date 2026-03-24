import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelOrder } from "../../../services/orderService";

export function useCancelOrder() {
  const queryClient = useQueryClient();

  const { mutate: cancel, isLoading: isCancelling } = useMutation({
    mutationFn: cancelOrder,
    onSuccess: (_, orderId) => {
      // Refresh the orders list and optionally individual order
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order", orderId] });
    },
    onError: (err) => console.error("Failed to cancel order:", err),
  });

  return { cancel, isCancelling };
}
