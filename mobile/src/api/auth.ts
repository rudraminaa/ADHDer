/**
 * ADHDer — Auth API
 */

import { apiClient } from './client';
import { LoginRequest, RegisterRequest, AuthResponse, OnboardingSurveyRequest, OnboardingResponse } from '../types';

export const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/register', data);
    return response.data;
  },

  refresh: async (refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> => {
    const response = await apiClient.post('/auth/refresh', { refreshToken });
    return response.data;
  },

  submitOnboarding: async (data: OnboardingSurveyRequest): Promise<OnboardingResponse> => {
    const response = await apiClient.post('/auth/onboarding', data);
    return response.data;
  },
};
