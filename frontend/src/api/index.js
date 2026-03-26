import axios from 'axios';

// Адрес твоего реального бэкенда (например, локальный сервер Python)
const API = axios.create({
  baseURL: 'http://localhost:8000/api', 
});

// 1. Запрос на авторизацию
export const loginUser = async (email, password) => {
  const response = await API.post('/auth/login', { email, password });
  return response.data; // Возвращает токен
};

// 2. Получение данных для графиков Дашборда
export const getDashboardStats = async () => {
  const response = await API.get('/stats');
  return response.data;
};

// 3. Запуск предсказания ML модели
export const predictDefect = async (batchId, parameters) => {
  const response = await API.post('/ml/predict', { batchId, parameters });
  return response.data; // Возвращает % риска дефекта
};