/**
 * ADHDer — Game Store
 * XP animations queue and level-up celebrations
 */

import { create } from 'zustand';

interface XPPopup {
  id: string;
  amount: number;
  action: string;
}

interface GameState {
  xpPopupQueue: XPPopup[];
  showLevelUp: boolean;
  newLevel: number;

  enqueueXPPopup: (amount: number, action: string) => void;
  dequeueXPPopup: () => void;
  triggerLevelUp: (level: number) => void;
  dismissLevelUp: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  xpPopupQueue: [],
  showLevelUp: false,
  newLevel: 0,

  enqueueXPPopup: (amount, action) =>
    set((state) => ({
      xpPopupQueue: [
        ...state.xpPopupQueue,
        { id: Date.now().toString(), amount, action },
      ],
    })),

  dequeueXPPopup: () =>
    set((state) => ({
      xpPopupQueue: state.xpPopupQueue.slice(1),
    })),

  triggerLevelUp: (newLevel) => set({ showLevelUp: true, newLevel }),

  dismissLevelUp: () => set({ showLevelUp: false }),
}));
