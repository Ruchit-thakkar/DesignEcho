import { create } from 'zustand';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with interceptor to add token
export const authApi = axios.create({
  baseURL: API_URL,
});

authApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
  isLoading: false,
  error: null,

  register: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authApi.post('/auth/register', userData);
      localStorage.setItem('token', response.data.token);
      set({ 
        user: response.data, 
        token: response.data.token, 
        isAuthenticated: true, 
        isLoading: false 
      });
      return true;
    } catch (error) {
      set({ 
        error: error.response?.data?.error || 'Registration failed', 
        isLoading: false 
      });
      return false;
    }
  },

  login: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authApi.post('/auth/login', userData);
      localStorage.setItem('token', response.data.token);
      set({ 
        user: response.data, 
        token: response.data.token, 
        isAuthenticated: true, 
        isLoading: false 
      });
      return true;
    } catch (error) {
      set({ 
        error: error.response?.data?.error || 'Login failed', 
        isLoading: false 
      });
      return false;
    }
  },

  logout: async () => {
    localStorage.removeItem('token');
    set({ user: null, token: null, isAuthenticated: false });
    try {
      await authApi.post('/auth/logout');
    } catch (error) {
      console.error('Logout error', error);
    }
  },

  checkAuth: async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      set({ isAuthenticated: false, user: null, token: null });
      return;
    }
    
    set({ isLoading: true });
    try {
      const response = await authApi.get('/auth/me');
      set({ user: response.data, isAuthenticated: true, isLoading: false });
    } catch (error) {
      // Token is invalid or expired
      localStorage.removeItem('token');
      set({ user: null, token: null, isAuthenticated: false, isLoading: false });
    }
  },

  updateTokenBalance: (newBalance) => set((state) => ({
    user: state.user ? { ...state.user, tokenBalance: newBalance } : null
  })),

  clearError: () => set({ error: null })
}));
