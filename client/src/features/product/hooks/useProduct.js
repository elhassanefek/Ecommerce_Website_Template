import { useQuery } from "@tanstack/react-query";
import { getProduct } from "../../../services/productService";

export function useProduct(productId) {
  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => getProduct(productId),
    enabled: !!productId,
  });
  return { product, isLoading, error };
}
