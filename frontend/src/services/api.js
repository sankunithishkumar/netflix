import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api';
const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY || '114791c1';
const OMDB_BASE = 'https://www.omdbapi.com/';

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !window.location.pathname.includes('/login') && !window.location.pathname.includes('/signup')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const searchMovies = async (query, page = 1) => {
  const { data } = await axios.get(OMDB_BASE, {
    params: {
      apikey: OMDB_API_KEY,
      s: query,
      page,
      type: 'movie'
    }
  });
  return data;
};

export const getMovieById = async (id) => {
  const { data } = await axios.get(OMDB_BASE, {
    params: {
      apikey: OMDB_API_KEY,
      i: id,
      plot: 'full'
    }
  });
  return data;
};
