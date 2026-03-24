import { useQuery } from "@tanstack/react-query";
import { getOrderById } from "../../../services/orderService";

export function useOrder(orderId) {
  const {
    data: order,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrderById(orderId),
    enabled: !!orderId, // only fetch if orderId exists
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });

  return { order, isLoading, error };
}
