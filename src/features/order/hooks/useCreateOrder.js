import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createOrder as createOrderService } from "../../../services/orderService";

export function useCreateOrder() {
  const querClient = useQueryClient();
  const { mutate: createOrder, isLoading: isCreating } = useMutation({
    mutationFn: createOrderService,
    onSuccess: (data) => {
      querClient.invalidateQueries(["orders"]);
      console.log(data);
    },
    onError: (err) => console.error(err),
  });
  return { createOrder, isCreating };
}
