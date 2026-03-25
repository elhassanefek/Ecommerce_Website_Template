import axios from "axios";
const customerapiClient = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});
// Attach JWT token

customerapiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken"); // save admin JWT after login
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Global response handler
customerapiClient.interceptors.response.use(
  (res) => res.data,
  (err) => Promise.reject(err.response?.data || err.message)
);

export default customerapiClient;
