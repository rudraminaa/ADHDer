/**
 * ADHDer — Chat API
 */

import { apiClient } from './client';
import { ChatRequest, ChatResponse } from '../types';

export const chatApi = {
  sendMessage: async (data: ChatRequest): Promise<ChatResponse> => {
    const response = await apiClient.post('/chat', data);
    return response.data;
  },

  getHistory: async (limit: number = 50): Promise<{ messages: ChatResponse['message'][] }> => {
    const response = await apiClient.get(`/chat/history?limit=${limit}`);
    return response.data;
  },
};
