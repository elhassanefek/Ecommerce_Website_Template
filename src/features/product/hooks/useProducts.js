import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../../services/productService";

export function useProducts() {
  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
  return { products, isLoading, error };
}
