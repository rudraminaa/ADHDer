/**
 * ADHDer — User Store
 * Current user profile, XP, and level state
 */

import { create } from 'zustand';
import { User, EmotionState } from '../types';

interface UserState {
  user: User | null;
  currentEmotion: EmotionState;

  setUser: (user: User) => void;
  updateXP: (xp: number, level: number) => void;
  setEmotion: (emotion: EmotionState) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  currentEmotion: 'calm',

  setUser: (user) => set({ user, currentEmotion: user.currentEmotion }),

  updateXP: (xp, level) =>
    set((state) => ({
      user: state.user ? { ...state.user, xp, level } : null,
    })),

  setEmotion: (currentEmotion) => set({ currentEmotion }),
}));
