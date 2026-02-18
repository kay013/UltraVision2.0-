import { create } from 'zustand';
import { contentService } from '../api/services';

export const useContentStore = create((set) => ({
  content: [],
  categories: [],
  selectedContent: null,
  isLoading: false,
  error: null,
  page: 1,
  hasMore: true,

  fetchContent: async (pageNum = 1) => {
    set({ isLoading: true, error: null });
    try {
      const response = await contentService.getAll(pageNum, 10);
      set((state) => ({
        content: pageNum === 1 ? response.data.items : [...state.content, ...response.data.items],
        page: pageNum,
        hasMore: response.data.hasMore,
        isLoading: false,
      }));
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Erro ao carregar conteúdo',
        isLoading: false,
      });
    }
  },

  fetchContentById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await contentService.getById(id);
      set({
        selectedContent: response.data,
        isLoading: false,
      });
      return response.data;
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Erro ao carregar conteúdo',
        isLoading: false,
      });
      throw error;
    }
  },

  searchContent: async (query) => {
    set({ isLoading: true, error: null });
    try {
      const response = await contentService.search(query);
      set({
        content: response.data,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Erro na busca',
        isLoading: false,
      });
    }
  },

  fetchCategories: async () => {
    try {
      const response = await contentService.getCategories();
      set({ categories: response.data });
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Erro ao carregar categorias',
      });
    }
  },

  clearError: () => set({ error: null }),
  resetContent: () => set({ content: [], page: 1, hasMore: true }),
}));
