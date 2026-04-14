/**
 * ADHDer — Gamification API
 */

import { apiClient } from './client';
import { XPStatusResponse, XPHistoryResponse } from '../types';

export const gamificationApi = {
  getXPStatus: async (): Promise<XPStatusResponse> => {
    const response = await apiClient.get('/me/xp');
    return response.data;
  },

  getXPHistory: async (): Promise<XPHistoryResponse> => {
    const response = await apiClient.get('/me/xp/history');
    return response.data;
  },
};
