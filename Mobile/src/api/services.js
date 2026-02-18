import client from './client';

export const authService = {
  login: (email, password) =>
    client.post('/auth/login', { email, password }),
  
  signup: (name, email, password) =>
    client.post('/auth/signup', { name, email, password }),
  
  logout: () =>
    client.post('/auth/logout'),
  
  resetPassword: (email) =>
    client.post('/auth/forgot-password', { email }),
  
  verifyToken: () =>
    client.get('/auth/verify'),
};

export const contentService = {
  getAll: (page = 1, limit = 10) =>
    client.get(`/content?page=${page}&limit=${limit}`),
  
  getById: (id) =>
    client.get(`/content/${id}`),
  
  search: (query) =>
    client.get(`/content/search?q=${query}`),
  
  getCategories: () =>
    client.get('/content/categories'),
};

export const subscriptionService = {
  getPlans: () =>
    client.get('/subscriptions/plans'),
  
  subscribe: (planId) =>
    client.post('/subscriptions/subscribe', { planId }),
  
  unsubscribe: () =>
    client.post('/subscriptions/unsubscribe'),
  
  getMySubscription: () =>
    client.get('/subscriptions/my-subscription'),
};

export const userService = {
  getProfile: () =>
    client.get('/users/profile'),
  
  updateProfile: (data) =>
    client.put('/users/profile', data),
  
  changePassword: (currentPassword, newPassword) =>
    client.post('/users/change-password', { currentPassword, newPassword }),
  
  deleteAccount: () =>
    client.delete('/users/profile'),
};
