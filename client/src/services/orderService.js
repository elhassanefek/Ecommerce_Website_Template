import customerapiClient from "./apiClientv1";
import apiClient from "./apiClient";

export const createOrder = async (orderData) => {
  const res = await customerapiClient.post("/orders", orderData);
  return res.order;
};

export const getOrders = async () => {
  try {
    const res = await customerapiClient.get("/orders");
    return res.data;
  } catch {
    const { data } = await apiClient.get("/orders");
    return data;
  }
};

export const getOrder = async (orderId) => {
  try {
    const res = await customerapiClient.get(`/orders/${orderId}`);
    return res.data;
  } catch {
    const { data } = await apiClient.get(`/orders/${orderId}`);
    return data;
  }
};

export const cancelOrder = async (orderId) => {
  try {
    const res = await customerapiClient.patch(`/orders/${orderId}/cancel`);
    return res.data;
  } catch {
    const { data } = await apiClient.patch(`/orders/${orderId}/cancel`);
    return data;
  }
};

export const trackOrder = async (orderId) => {
  try {
    const res = await customerapiClient.get(`/orders/${orderId}/track`);
    return res.data;
  } catch {
    const { data } = await apiClient.get(`/orders/${orderId}/track`);
    return data;
  }
};
