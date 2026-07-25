import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createOrder as createOrderService } from "../../../services/orderService";

export function useCreateOrder() {
  const queryClient = useQueryClient();
  const { mutate: createOrder, isLoading: isCreating } = useMutation({
    mutationFn: createOrderService,
    onSuccess: () => {
      queryClient.invalidateQueries(["orders"]);
    },
    onError: (err) => console.error(err),
  });
  return { createOrder, isCreating };
}
