import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminCreateProduct } from "../../../services/dashboardService";

export function useCreateProduct() {
  const queryClient = useQueryClient();
  const { mutate: createProduct, isLoading: isCreating } = useMutation({
    mutationFn: adminCreateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminProducts"] });
    },
  });
  return { createProduct, isCreating };
}
