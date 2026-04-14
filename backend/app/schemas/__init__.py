"""
ADHDer — Pydantic Schemas
Request/response models for all API endpoints
"""

from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


# --- Auth ---
class RegisterRequest(BaseModel):
    email: str
    password: str
    name: str


class LoginRequest(BaseModel):
    email: str
    password: str


class AuthResponse(BaseModel):
    access_token: str
    refresh_token: str
    user: "UserResponse"


class RefreshRequest(BaseModel):
    refresh_token: str


# --- User ---
class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    xp: int
    level: int
    current_emotion: str = "calm"
    onboarding_completed: bool
    created_at: datetime


# --- Chat ---
class ChatRequest(BaseModel):
    message: str
    conversation_id: Optional[str] = None


class ChatMessageResponse(BaseModel):
    id: str
    role: str
    content: str
    emotion_detected: Optional[str] = None
    timestamp: datetime
    metadata: Optional[dict] = None


class ChatResponse(BaseModel):
    message: ChatMessageResponse
    emotion_detected: str
    xp_awarded: Optional[int] = None
    recommendation: Optional[dict] = None


# --- Tasks ---
class CreateTaskRequest(BaseModel):
    title: str
    description: Optional[str] = ""


class MicroStepSchema(BaseModel):
    id: str
    title: str
    completed: bool
    order: int


class TaskResponse(BaseModel):
    id: str
    user_id: str
    title: str
    description: str
    status: str
    difficulty: str
    micro_steps: List[MicroStepSchema]
    xp_value: int
    created_at: datetime
    completed_at: Optional[datetime] = None


class UpdateTaskRequest(BaseModel):
    status: Optional[str] = None
    title: Optional[str] = None


class UpdateStepRequest(BaseModel):
    completed: bool


# --- Assessments ---
class SubmitAssessmentRequest(BaseModel):
    type: str  # asrs, phq9, gad7
    responses: List[int]


class AssessmentResponse(BaseModel):
    id: str
    type: str
    score: int
    severity: str
    created_at: datetime
    xp_awarded: int = 0


# --- Gamification ---
class XPStatusResponse(BaseModel):
    current_xp: int
    level: int
    xp_to_next_level: int
    next_level_xp: int


class XPLogResponse(BaseModel):
    id: str
    action: str
    xp_amount: int
    timestamp: datetime


class XPHistoryResponse(BaseModel):
    logs: List[XPLogResponse]
    total_today: int


# --- Onboarding ---
class OnboardingSurveyRequest(BaseModel):
    responses: List[dict]  # [{question_id, value}]


# Rebuild forward refs
AuthResponse.model_rebuild()
