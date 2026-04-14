/**
 * ADHDer — Task Store
 * Active tasks and micro-step state
 */

import { create } from 'zustand';
import { Task } from '../types';

interface TaskState {
  tasks: Task[];
  activeTask: Task | null;

  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  removeTask: (id: string) => void;
  setActiveTask: (task: Task | null) => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  activeTask: null,

  setTasks: (tasks) => set({ tasks }),

  addTask: (task) =>
    set((state) => ({ tasks: [task, ...state.tasks] })),

  updateTask: (updatedTask) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === updatedTask.id ? updatedTask : t
      ),
      activeTask:
        state.activeTask?.id === updatedTask.id
          ? updatedTask
          : state.activeTask,
    })),

  removeTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
      activeTask: state.activeTask?.id === id ? null : state.activeTask,
    })),

  setActiveTask: (activeTask) => set({ activeTask }),
}));
