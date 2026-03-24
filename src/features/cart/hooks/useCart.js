import { useQuery } from "@tanstack/react-query";

import { getCart } from "../../../services/cartService";
export function useCart() {
  const {
    data: shoppingCartProducts,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["CartProducts"],
    queryFn: getCart,
  });
  return { shoppingCartProducts, isLoading, error };
}
