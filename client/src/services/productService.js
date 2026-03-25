import apiClient from "./apiClient";

export const getProducts = async () => {
  const { data } = await apiClient.get("/products");
  return data;
};

export const getProduct = async (productId) => {
  const { data } = await apiClient.get(`/products/${productId}`);
  return data;
};
