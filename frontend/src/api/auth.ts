import api from './axios';
import type { AuthResponse } from '../types';

export const authApi = {
  login: (username: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { username, password }),

  register: (data: {
    username: string;
    email: string;
    password: string;
    fullName: string;
    role: string;
  }) => api.post<AuthResponse>('/auth/register', data),
};
