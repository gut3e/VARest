import axios from 'axios';

// Na AWS ou local, se VITE_API_URL não for informada, usa a rota relativa '/api'
// que o Nginx / proxy redireciona automaticamente para o backend
const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: baseURL.endsWith('/api') ? baseURL : `${baseURL}/api`,
});

export default api;
