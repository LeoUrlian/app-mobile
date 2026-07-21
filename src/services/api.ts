import axios from 'axios';

// eslint-disable-next-line import/no-named-as-default-member
const api = axios.create({
  baseURL: 'https://sua-api.com/api', // Troque pela URL real
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token automaticamente
api.interceptors.request.use(async (config) => {
  // Aqui você lê o token do AsyncStorage ou de um context
  // const token = await AsyncStorage.getItem('@app:token');
  // if (token) {
  //   config.headers.Authorization = `Bearer ${token}`;
  // }
  return config;
});

// Interceptor para tratar erros globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado — redirecionar para login
    }
    return Promise.reject(error);
  },
);

export default api;
