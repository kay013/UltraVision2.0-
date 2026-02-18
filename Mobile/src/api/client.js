import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://localhost:5000/api'; // Ajuste conforme seu backend
// Para produção: process.env.EXPO_PUBLIC_API_URL

const client = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Interceptor para adicionar token nas requisições
client.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratamento de erros
client.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expirado, fazer logout
      await AsyncStorage.removeItem('auth_token');
      // Navigate to login (será tratado no app)
    }
    return Promise.reject(error);
  }
);

export default client;
