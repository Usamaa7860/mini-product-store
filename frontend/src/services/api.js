// src/services/api.js
import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Attach JWT automatically
api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export const authApi = {
  signup: (data) => api.post('/auth/signup', data),
  login:  (data) => api.post('/auth/login',  data),
};

export const productApi = {
  getAll:   ()   => api.get('/products'),
  getById:  (id) => api.get(`/products/${id}`),
};

export default api;
