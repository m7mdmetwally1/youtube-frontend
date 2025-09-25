import axios from 'axios';
import tokenManager from './tokenManager';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = tokenManager.getToken();
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    console.error('Request setup error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error);

    if (error.response) {
      const { status, data } = error.response;
      
      if (status === 401) {
        tokenManager.clearAuth();
        
        if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
          window.location.href = '/login';
        }
        
        throw new Error('Session expired. Please login again.');
      }
      
      if (status === 400) {
        const message = data?.message || data?.error || 'Invalid request data';
        throw new Error(message);
      }
      
      if (status === 404) {
        throw new Error('Requested resource not found');
      }
      
      if (status >= 500) {
        throw new Error('Server error. Please try again later.');
      }
      
      const message = data?.message || data?.error || `Request failed with status ${status}`;
      throw new Error(message);
      
    } else if (error.request) {
      throw new Error('Network error. Please check your connection.');
      
    } else {
      throw new Error('An unexpected error occurred.');
    }
  }
);

export default api;
