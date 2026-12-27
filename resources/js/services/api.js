import axios from 'axios';
import { API_BASE_URL } from '../config';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 15000,
    headers: {
        Accept: 'application/json',
    },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('flipplay_token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API ERROR:', {
            url: error.config?.url,
            baseURL: error.config?.baseURL,
            status: error.response?.status,
            message: error.message,
        });

        if (
            error.response?.status === 401 &&
            localStorage.getItem('flipplay_token')
        ) {
            localStorage.removeItem('flipplay_token');
            localStorage.removeItem('flipplay_user');

            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }

        return Promise.reject(error);
    }
);

export default api;

