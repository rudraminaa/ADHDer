/**
 * ADHDer — Tasks API
 */

import { apiClient } from './client';
import { CreateTaskRequest, UpdateTaskRequest, DecomposeTaskResponse, Task } from '../types';

export const tasksApi = {
  list: async (): Promise<{ tasks: Task[] }> => {
    const response = await apiClient.get('/tasks');
    return response.data;
  },

  create: async (data: CreateTaskRequest): Promise<{ task: Task }> => {
    const response = await apiClient.post('/tasks', data);
    return response.data;
  },

  get: async (id: string): Promise<{ task: Task }> => {
    const response = await apiClient.get(`/tasks/${id}`);
    return response.data;
  },

  update: async (id: string, data: UpdateTaskRequest): Promise<{ task: Task; xpAwarded?: number }> => {
    const response = await apiClient.patch(`/tasks/${id}`, data);
    return response.data;
  },

  decompose: async (id: string): Promise<DecomposeTaskResponse> => {
    const response = await apiClient.post(`/tasks/${id}/decompose`);
    return response.data;
  },

  toggleStep: async (taskId: string, stepIndex: number, completed: boolean): Promise<{ task: Task; xpAwarded?: number }> => {
    const response = await apiClient.patch(`/tasks/${taskId}/steps/${stepIndex}`, { completed });
    return response.data;
  },
};
