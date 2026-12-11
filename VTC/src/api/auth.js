import axios from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');

function getApiUrl(endpoint) {
  if (!apiBaseUrl) {
    throw new Error('VITE_API_URL is not configured.');
  }

  return `${apiBaseUrl}/${endpoint}`;
}

export function register(formData) {
  return axios.post(getApiUrl('register'), formData);
}

export function login(credentials) {
  return axios.post(getApiUrl('login'), credentials);
}

export function logout() {
  return axios.post(getApiUrl('logout'));
}