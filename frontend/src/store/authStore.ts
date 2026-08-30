import { create } from 'zustand';
import { User } from '../types';
import { api } from '../services/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  demoLogin: () => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  loading: true,
  error: null,

  clearError: () => set({ error: null }),

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post('/auth/login', { email, password });
      const { user, token } = res.data.data;
      localStorage.setItem('datastory_token', token);
      localStorage.setItem('datastory_user', JSON.stringify(user));
      set({ user, token, isAuthenticated: true, loading: false });
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Login failed. Please check your credentials.';
      set({ error: msg, loading: false });
      throw new Error(msg);
    }
  },

  register: async (name, email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post('/auth/register', { name, email, password });
      const { user, token } = res.data.data;
      localStorage.setItem('datastory_token', token);
      localStorage.setItem('datastory_user', JSON.stringify(user));
      set({ user, token, isAuthenticated: true, loading: false });
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Registration failed. Please try again.';
      set({ error: msg, loading: false });
      throw new Error(msg);
    }
  },

  demoLogin: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.post('/auth/demo');
      const { user, token } = res.data.data;
      localStorage.setItem('datastory_token', token);
      localStorage.setItem('datastory_user', JSON.stringify(user));
      set({ user, token, isAuthenticated: true, loading: false });
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Demo login failed.';
      set({ error: msg, loading: false });
      throw new Error(msg);
    }
  },

  logout: () => {
    localStorage.removeItem('datastory_token');
    localStorage.removeItem('datastory_user');
    set({ user: null, token: null, isAuthenticated: false, loading: false });
  },

  checkAuth: async () => {
    set({ loading: true });
    try {
      const token = localStorage.getItem('datastory_token');
      if (!token) {
        set({ user: null, token: null, isAuthenticated: false, loading: false });
        return;
      }

      const res = await api.get('/auth/me');
      const user = res.data.data.user;
      set({ user, token, isAuthenticated: true, loading: false });
    } catch {
      localStorage.removeItem('datastory_token');
      localStorage.removeItem('datastory_user');
      set({ user: null, token: null, isAuthenticated: false, loading: false });
    }
  },
}));
