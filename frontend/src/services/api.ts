import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach token
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('datastory_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Response interceptor: handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      // Avoid redirecting if already on login/register/landing
      const pathname = window.location.pathname;
      if (!['/', '/login', '/register'].includes(pathname)) {
        localStorage.removeItem('datastory_token');
        localStorage.removeItem('datastory_user');
        window.location.href = '/login?expired=true';
      }
    }
    return Promise.reject(error);
  }
);
