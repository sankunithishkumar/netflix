import { api } from './api.js';

export const signup = async (email, password) => {
  const { data } = await api.post('/auth/signup', { email, password });
  return data;
};

export const login = async (email, password) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
};

export const getMe = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};
