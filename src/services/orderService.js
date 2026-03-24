import apiClient from "./apiClient";
import customerapiClient from "./apiClientv1";
export const getOrders = async () => {
  const { data } = await apiClient.get("/orders");
  return data;
};
export const createOrder = async (orderData) => {
  const { order } = await customerapiClient.post("/orders", orderData);

  return order;
};
export const getOrder = async (orderId) => {
  const { data } = await apiClient.get(`/orders/${orderId}`);
  return data;
};

export const cancelOrder = async (orderId) => {
  const { data } = await apiClient.patch(`/orders/${orderId}/cancel`);
  return data;
};

export const trackOrder = async (orderId) => {
  const { data } = await apiClient.get(`/orders/${orderId}/track`);
};
