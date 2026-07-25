import customerapiClient from "./apiClientv1";

const normalizeProduct = (p) => ({
  id: p._id,
  title: p.name,
  price: p.basePrice,
  image: p.images?.[0] || p.thumbnail || "",
  category: p.category,
  description: p.description,
  stock: p.stock,
  slug: p.slug,
  isActive: p.isActive,
  isFeatured: p.isFeatured,
  brand: p.brand,
  createdAt: p.createdAt,
  variants: p.variants,
  _raw: p,
});

export const adminGetProducts = async (params = {}) => {
  const query = new URLSearchParams({ limit: "50", ...params }).toString();
  const res = await customerapiClient.get(`/products?${query}`);
  return {
    products: (res.data?.products || []).map(normalizeProduct),
    pagination: res.data?.pagination,
  };
};

export const adminGetInactiveProducts = async () => {
  const res = await customerapiClient.get("/products/inactive/list");
  return res.products || [];
};

export const adminCreateProduct = async (formData) => {
  const res = await customerapiClient.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data?.product;
};

export const adminUpdateProduct = async ({ id, formData }) => {
  const res = await customerapiClient.patch(`/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data?.product;
};

export const adminDeleteProduct = async (id) => {
  await customerapiClient.delete(`/products/${id}`);
};

export const adminGetOrders = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await customerapiClient.get(`/orders?${query}`);
  return { orders: res.data, pagination: res.pagination };
};

export const adminGetOrder = async (orderId) => {
  const res = await customerapiClient.get(`/orders/${orderId}`);
  return res.data;
};

export const adminUpdateOrderStatus = async ({ orderId, newStatus }) => {
  const res = await customerapiClient.patch(`/orders/${orderId}/status`, {
    newStatus,
  });
  return res.data;
};

export const adminMarkAsPaid = async (orderId) => {
  const res = await customerapiClient.patch(`/orders/${orderId}/markPaid`);
  return res.data;
};

export const adminMarkAsDelivered = async (orderId) => {
  const res = await customerapiClient.patch(`/orders/${orderId}/markDelivered`);
  return res.data;
};

export const adminDeleteOrder = async (orderId) => {
  await customerapiClient.delete(`/orders/${orderId}`);
};

export const adminGetRevenue = async () => {
  const res = await customerapiClient.get("/orders/analytics/total-revenue");
  return res.revenue;
};

export const adminGetOrderCountByStatus = async () => {
  const res = await customerapiClient.get(
    "/orders/analytics/orders-count-by-status"
  );
  return { total: res.totalOrders, breakdown: res.breakdown };
};

export const adminGetAllUsers = async () => {
  const res = await customerapiClient.get("/users");
  return res.data;
};
