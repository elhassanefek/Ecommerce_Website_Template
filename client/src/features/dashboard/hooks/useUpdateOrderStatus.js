import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminUpdateOrderStatus } from "../../../services/dashboardService";

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();
  const { mutate: updateStatus, isLoading: isUpdating } = useMutation({
    mutationFn: adminUpdateOrderStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminOrders"] });
    },
  });
  return { updateStatus, isUpdating };
}
