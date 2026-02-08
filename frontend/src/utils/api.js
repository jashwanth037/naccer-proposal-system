import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  signup: (data) => api.post('/api/auth/signup', data),
  login: (email, password) => api.post('/api/auth/login', null, { params: { email, password } }),
  getMe: () => api.get('/api/auth/me'),
};

export const proposalAPI = {
  create: (data) => api.post('/api/proposals/', data),
  getMyProposals: () => api.get('/api/proposals/my'),
  getProposal: (id) => api.get(`/api/proposals/${id}`),
  deleteProposal: (id) => api.delete(`/api/proposals/${id}`),
};

export const evaluationAPI = {
  evaluate: (proposalId) => api.post(`/api/evaluations/${proposalId}/evaluate`),
  getEvaluation: (proposalId) => api.get(`/api/evaluations/${proposalId}`),
};

export default api;