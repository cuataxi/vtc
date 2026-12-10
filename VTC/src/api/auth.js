import axios from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');

export function register(formData) {
  if (!apiBaseUrl) {
    throw new Error('VITE_API_URL is not configured.');
  }

  return axios.post(`${apiBaseUrl}/register`, formData);
}