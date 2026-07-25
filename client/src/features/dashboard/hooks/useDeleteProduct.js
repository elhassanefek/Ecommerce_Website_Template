import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminDeleteProduct } from "../../../services/dashboardService";

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  const { mutate: deleteProduct, isLoading: isDeleting } = useMutation({
    mutationFn: adminDeleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminProducts"] });
    },
  });
  return { deleteProduct, isDeleting };
}
