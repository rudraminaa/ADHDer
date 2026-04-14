/**
 * ADHDer — Core Data Models
 */

// Emotional states tracked by the system
export type EmotionState = 'calm' | 'focused' | 'overwhelmed' | 'low' | 'anxious' | 'energized';

// Task status lifecycle
export type TaskStatus = 'pending' | 'active' | 'completed' | 'archived';

// Task difficulty levels
export type TaskDifficulty = 'easy' | 'medium' | 'hard';

// Assessment types
export type AssessmentType = 'asrs' | 'phq9' | 'gad7';

// Quest types
export type QuestType = 'daily' | 'weekly' | 'adaptive';

// Recommendation action types
export type RecommendationType = 'task' | 'break' | 'therapy' | 'chat';

// XP action types
export type XPAction = 'start_task' | 'complete_step' | 'complete_task' | 'recovery' | 'cbt_complete' | 'assessment_complete' | 'quest_complete';

export interface User {
  id: string;
  email: string;
  name: string;
  xp: number;
  level: number;
  currentEmotion: EmotionState;
  createdAt: string;
  onboardingCompleted: boolean;
}

export interface MicroStep {
  id: string;
  title: string;
  completed: boolean;
  order: number;
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: TaskStatus;
  difficulty: TaskDifficulty;
  microSteps: MicroStep[];
  xpValue: number;
  createdAt: string;
  completedAt?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  emotionDetected?: EmotionState;
  timestamp: string;
  metadata?: {
    type?: 'chat' | 'cbt_prompt' | 'task_suggestion' | 'safety';
    reasoning?: string;
  };
}

export interface EmotionalStateLog {
  id: string;
  userId: string;
  state: EmotionState;
  confidence: number;
  timestamp: string;
}

export interface XPLog {
  id: string;
  userId: string;
  action: XPAction;
  xpAmount: number;
  timestamp: string;
}

export interface Assessment {
  id: string;
  userId: string;
  type: AssessmentType;
  responses: number[];
  score: number;
  severity: string;
  createdAt: string;
}

export interface Quest {
  id: string;
  userId: string;
  type: QuestType;
  title: string;
  description: string;
  targetAction: XPAction;
  targetCount: number;
  progress: number;
  xpReward: number;
  expiresAt?: string;
  status: 'active' | 'completed' | 'expired';
}

export interface Recommendation {
  type: RecommendationType;
  title: string;
  description: string;
  reasoning: string;
  action: string; // navigation route or action identifier
  priority: number;
}

export interface InsightData {
  focusTrend: { date: string; tasksCompleted: number }[];
  moodDistribution: { state: EmotionState; count: number }[];
  bestHours: { hour: number; productivity: number }[];
  weeklyXP: number;
  streak: number;
}

// Onboarding survey question
export interface SurveyQuestion {
  id: string;
  text: string;
  category: 'attention' | 'hyperactivity' | 'emotional' | 'lifestyle';
  options: { label: string; value: number }[];
}
