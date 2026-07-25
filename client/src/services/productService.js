import customerapiClient from "./apiClientv1";
import apiClient from "./apiClient";

const normalizeProduct = (p) => ({
  id: p._id || p.id,
  title: p.name || p.title,
  price: p.basePrice || p.price,
  image: p.images?.[0] || p.thumbnail || p.image || "",
  category: p.category,
  description: p.description,
  rating: {
    rate: p.ratingsAverage || p.rating?.rate || 0,
    count: p.ratingsQuantity || p.rating?.count || 0,
  },
  brand: p.brand,
  stock: p.stock,
  slug: p.slug,
  isFeatured: p.isFeatured,
  variants: p.variants,
  _raw: p,
});

const fallbackProducts = async () => {
  const { data } = await apiClient.get("/products");
  return data.map(normalizeProduct);
};

const fallbackProduct = async (productId) => {
  const { data } = await apiClient.get(`/products/${productId}`);
  return normalizeProduct(data);
};

export const getProducts = async () => {
  try {
    const res = await customerapiClient.get("/products");
    return (res.data?.products || []).map(normalizeProduct);
  } catch {
    return fallbackProducts();
  }
};

export const getProduct = async (productId) => {
  try {
    const res = await customerapiClient.get(`/products/${productId}`);
    return normalizeProduct(res.data?.product);
  } catch {
    return fallbackProduct(productId);
  }
};
