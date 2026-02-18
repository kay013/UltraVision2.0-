import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../api/services';

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,

  setUser: (user) => set({ user }),
  
  setError: (error) => set({ error }),
  
  clearError: () => set({ error: null }),

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.login(email, password);
      const { token, user } = response.data;
      
      await AsyncStorage.setItem('auth_token', token);
      set({
        token,
        user,
        isAuthenticated: true,
        isLoading: false,
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao fazer login';
      set({
        error: message,
        isLoading: false,
        isAuthenticated: false,
      });
      throw error;
    }
  },

  signup: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.signup(name, email, password);
      const { token, user } = response.data;
      
      await AsyncStorage.setItem('auth_token', token);
      set({
        token,
        user,
        isAuthenticated: true,
        isLoading: false,
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao criar conta';
      set({
        error: message,
        isLoading: false,
      });
      throw error;
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await authService.logout();
      await AsyncStorage.removeItem('auth_token');
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const token = await AsyncStorage.getItem('auth_token');
      
      if (!token) {
        set({ isLoading: false, isAuthenticated: false });
        return;
      }

      const response = await authService.verifyToken();
      set({
        token,
        user: response.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      await AsyncStorage.removeItem('auth_token');
      set({
        isLoading: false,
        isAuthenticated: false,
        token: null,
        user: null,
      });
    }
  },

  resetPassword: async (email) => {
    set({ isLoading: true, error: null });
    try {
      await authService.resetPassword(email);
      set({ isLoading: false });
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao resetar senha';
      set({ error: message, isLoading: false });
      throw error;
    }
  },
}));
