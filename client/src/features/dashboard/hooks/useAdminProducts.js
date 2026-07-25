import { useQuery } from "@tanstack/react-query";
import { adminGetProducts } from "../../../services/dashboardService";

export function useAdminProducts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["adminProducts"],
    queryFn: () => adminGetProducts(),
  });
  return { products: data?.products || [], pagination: data?.pagination, isLoading, error };
}
