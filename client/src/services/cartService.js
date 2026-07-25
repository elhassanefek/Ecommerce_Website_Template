import customerapiClient from "./apiClientv1";

export const getCart = async () => {
  const res = await customerapiClient.get("/cart");
  return res.data;
};

export const addToCart = async (item) => {
  const res = await customerapiClient.post("/cart", item);
  return res.data;
};

export const removeFromCart = async (itemId) => {
  const res = await customerapiClient.delete(`/cart/items/${itemId}`);
  return res.data;
};

export const clearCart = async () => {
  const res = await customerapiClient.delete("/cart");
  return res.data;
};

export const updateCartItem = async ({ itemId, quantity }) => {
  const res = await customerapiClient.patch(`/cart/items/${itemId}`, { quantity });
  return res.data;
};
