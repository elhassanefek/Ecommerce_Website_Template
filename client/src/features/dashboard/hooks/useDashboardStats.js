import { useQuery } from "@tanstack/react-query";
import { adminGetRevenue, adminGetOrderCountByStatus } from "../../../services/dashboardService";

export function useDashboardStats() {
  const revenue = useQuery({
    queryKey: ["adminRevenue"],
    queryFn: adminGetRevenue,
  });

  const orderCounts = useQuery({
    queryKey: ["adminOrderCounts"],
    queryFn: adminGetOrderCountByStatus,
  });

  return {
    revenue: revenue.data,
    orderCounts: orderCounts.data,
    isLoading: revenue.isLoading || orderCounts.isLoading,
  };
}
