import { create } from 'zustand';
import { subscriptionService } from '../api/services';

export const useSubscriptionStore = create((set) => ({
  plans: [],
  currentSubscription: null,
  isLoading: false,
  error: null,

  fetchPlans: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await subscriptionService.getPlans();
      set({
        plans: response.data,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Erro ao carregar planos',
        isLoading: false,
      });
    }
  },

  fetchMySubscription: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await subscriptionService.getMySubscription();
      set({
        currentSubscription: response.data,
        isLoading: false,
      });
      return response.data;
    } catch (error) {
      set({
        currentSubscription: null,
        isLoading: false,
      });
    }
  },

  subscribe: async (planId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await subscriptionService.subscribe(planId);
      set({
        currentSubscription: response.data,
        isLoading: false,
      });
      return response.data;
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Erro ao se inscrever',
        isLoading: false,
      });
      throw error;
    }
  },

  unsubscribe: async () => {
    set({ isLoading: true, error: null });
    try {
      await subscriptionService.unsubscribe();
      set({
        currentSubscription: null,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Erro ao cancelar inscrição',
        isLoading: false,
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
