/**
 * ADHDer Design System — Animation Constants
 * Duration: 200-400ms per Design Blueprint
 * Smooth transitions, no abrupt motion
 */

export const animations = {
  // Durations in ms
  duration: {
    fast:    200,   // Micro-interactions (button press, toggle)
    normal:  300,   // Screen transitions, card reveals
    slow:    400,   // Complex animations, modal opens
    xslow:   600,   // Level-up celebrations
  },

  // Spring configs for Reanimated
  spring: {
    gentle: {
      damping: 20,
      stiffness: 100,
      mass: 1,
    },
    snappy: {
      damping: 15,
      stiffness: 150,
      mass: 0.8,
    },
    bouncy: {
      damping: 10,
      stiffness: 180,
      mass: 0.6,
    },
  },

  // Easing curves
  easing: {
    enter: 'ease-out',
    exit: 'ease-in',
    move: 'ease-in-out',
  },
} as const;
