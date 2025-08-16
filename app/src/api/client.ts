import axios from 'axios';

const API_KEY = '4Jpae6P8WQaqsOehz6yWEaRPK3r8Rcjr6aiURjXG';
const BASE_URL = 'https://intelligence-api-prod.ent.sdy.ai/v1';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'x-api-key': API_KEY,
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('API Key invalid or expired');
    }
    return Promise.reject(error);
  }
);