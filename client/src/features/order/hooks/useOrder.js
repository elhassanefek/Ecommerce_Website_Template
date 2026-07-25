import { useQuery } from "@tanstack/react-query";
import { getOrder } from "../../../services/orderService";

export function useOrder(orderId) {
  const {
    data: order,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrder(orderId),
    enabled: !!orderId,
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });

  return { order, isLoading, error };
}
