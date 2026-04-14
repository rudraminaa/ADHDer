/**
 * ADHDer — API Request/Response Types
 */

import { ChatMessage, EmotionState, Task, User, Assessment, Recommendation, InsightData, XPLog, Quest, MicroStep } from './models';

// Auth
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// Chat
export interface ChatRequest {
  message: string;
  conversationId?: string;
}

export interface ChatResponse {
  message: ChatMessage;
  emotionDetected: EmotionState;
  xpAwarded?: number;
  recommendation?: Recommendation;
}

// Tasks
export interface CreateTaskRequest {
  title: string;
  description?: string;
}

export interface DecomposeTaskResponse {
  task: Task;
  microSteps: MicroStep[];
}

export interface UpdateTaskRequest {
  status?: string;
  title?: string;
}

export interface UpdateStepRequest {
  completed: boolean;
}

// Assessments
export interface SubmitAssessmentRequest {
  type: string;
  responses: number[];
}

export interface AssessmentResponse {
  assessment: Assessment;
  xpAwarded: number;
}

// Gamification
export interface XPStatusResponse {
  currentXP: number;
  level: number;
  xpToNextLevel: number;
  nextLevelXP: number;
}

export interface XPHistoryResponse {
  logs: XPLog[];
  totalToday: number;
}

// Insights
export interface InsightsResponse {
  insights: InsightData;
}

// Onboarding
export interface OnboardingSurveyRequest {
  responses: { questionId: string; value: number }[];
}

export interface OnboardingResponse {
  user: User;
  initialRecommendation: Recommendation;
}

// Generic API response wrapper
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface ApiError {
  detail: string;
  status: number;
}
