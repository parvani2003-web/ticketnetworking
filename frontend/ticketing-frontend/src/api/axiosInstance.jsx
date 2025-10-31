// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://127.0.0.1:8000",
// });

// // ✅ Automatically attach token to every API request
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// export default api;



// src/api/axiosInstance.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
  timeout: 10000, // optional 10s timeout
});

// ✅ Automatically attach token to every API request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Handle expired or invalid token (auto logout)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login"; // redirect user
    }
    return Promise.reject(error);
  }
);

// ✅ Helper functions for Tickets (same logic used in your dashboard)
export const fetchTickets = async (filters = {}) => {
  const { location, status } = filters;
  const params = {};
  if (location) params.location = location;
  if (status) params.status = status;

  const response = await api.get("/tickets", { params });
  return response.data;
};

export const assignTicket = async (ticketId, engineerId) => {
  const response = await api.put(`/tickets/${ticketId}/assign`, {
    engineer_id: engineerId,
  });
  return response.data;
};

export default api;
