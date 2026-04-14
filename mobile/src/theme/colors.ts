/**
 * ADHDer Design System — Color Tokens
 * Dark theme, low contrast, soft palette (per Design Blueprint)
 * ADHD-friendly: calming, non-overwhelming
 */

export const colors = {
  // Backgrounds — deep dark base
  bg: {
    primary:   '#0D0D12',
    secondary: '#16161F',
    tertiary:  '#1E1E2A',
    overlay:   'rgba(0,0,0,0.6)',
  },

  // Surfaces — card & elevated elements
  surface: {
    default:  '#1A1A26',
    elevated: '#222233',
    muted:    '#2A2A3A',
    border:   '#2E2E40',
  },

  // Accent — soft, calming
  accent: {
    primary:   '#7B6EF6',  // Soft purple — main actions
    secondary: '#4ECDC4',  // Teal — success/completion
    tertiary:  '#FF8A65',  // Warm coral — energy/tasks
    warning:   '#FFD54F',  // Soft amber — caution
    danger:    '#EF5350',  // Risk/safety
  },

  // Text — low contrast per spec
  text: {
    primary:   '#E8E6F0',
    secondary: '#9B97B0',
    muted:     '#6B6880',
    inverse:   '#0D0D12',
  },

  // Gamification
  xp: {
    bar:       '#7B6EF6',
    glow:      'rgba(123,110,246,0.3)',
    levelUp:   '#4ECDC4',
    barBg:     '#2A2A3A',
  },

  // Emotion states
  mood: {
    calm:        '#4ECDC4',
    focused:     '#7B6EF6',
    overwhelmed: '#FF8A65',
    low:         '#78909C',
    anxious:     '#FFD54F',
    energized:   '#66BB6A',
  },

  // Transparent helpers
  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export type ColorToken = typeof colors;
