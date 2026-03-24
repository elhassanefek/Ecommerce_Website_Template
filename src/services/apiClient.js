import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://fakestoreapi.com",

  headers: {
    "Content-Type": "application/json",
  },
});

// // Request interceptor to add auth token if available
// apiClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token"); // or sessionStorage
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response interceptor (optional: global error handling)
// apiClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response) {
//       console.error("API Error:", error.response.status, error.response.data);
//       // You can handle specific errors globally here, e.g., logout on 401
//     }
//     return Promise.reject(error);
//   }
// );

export default apiClient;
