import { useQuery } from "@tanstack/react-query";
import { adminGetOrders } from "../../../services/dashboardService";

export function useAdminOrders(params = {}) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["adminOrders", params],
    queryFn: () => adminGetOrders(params),
  });
  return { orders: data?.orders || [], pagination: data?.pagination, isLoading, error };
}
