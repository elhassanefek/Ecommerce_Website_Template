import { useQuery } from "@tanstack/react-query";
import { getOrders } from "../../../services/orderService";

export function useOrders() {
  const {
    data: orders,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["orders"],
    queryFn: getOrders,
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 1,
  });

  return { orders, isLoading, error };
}
