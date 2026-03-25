import apiClient from "./apiClient";

export const getCart = async () => {
  const { data } = await apiClient.get("/cart");
  return data;
};

export const addToCart = async (item) => {
  const { data } = await apiClient.post("/cart", item);
  return data;
};

export const removeFromCart = async (productId) => {
  const { data } = await apiClient.delete(`/cart/${productId}`);
  return data;
};

export const clearCart = async () => {
  const { data } = await apiClient.delete("/cart");
  return data;
};

export const updateCartItem = async ({ productId, quantity }) => {
  const { data } = await apiClient.patch(`/cart/${productId}`, { quantity });
  return data;
};
