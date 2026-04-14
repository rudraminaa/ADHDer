"""
ADHDer — Decision Engine
Central controller per Architecture.md
Selects next action based on user context
"""

from typing import Optional
from app.core.emotion_engine import detect_emotion


class DecisionContext:
    def __init__(
        self,
        emotional_state: str = "calm",
        risk_level: str = "none",
        energy_level: str = "normal",
        tasks_pending: int = 0,
        tasks_completed_today: int = 0,
        last_activity_hours: float = 0,
        xp: int = 0,
    ):
        self.emotional_state = emotional_state
        self.risk_level = risk_level
        self.energy_level = energy_level
        self.tasks_pending = tasks_pending
        self.tasks_completed_today = tasks_completed_today
        self.last_activity_hours = last_activity_hours
        self.xp = xp


class DecisionResult:
    def __init__(self, action: str, params: dict = None, reasoning: str = ""):
        self.action = action
        self.params = params or {}
        self.reasoning = reasoning

    def to_dict(self):
        return {
            "action": self.action,
            "params": self.params,
            "reasoning": self.reasoning,
        }


def decision_engine(context: DecisionContext) -> DecisionResult:
    """
    Central decision engine per Architecture.md.
    Deterministic logic — AI is NOT used for decisions.
    """

    # Priority 1: Risk detection
    if context.risk_level == "high":
        return DecisionResult(
            action="safety_intervention",
            reasoning="Detected signs of distress. Providing support resources.",
        )

    # Priority 2: Emotional overwhelm
    if context.emotional_state == "overwhelmed":
        return DecisionResult(
            action="cbt_intervention",
            params={"type": "cognitive_restructuring"},
            reasoning="You seem overwhelmed. Let's take a step back and reframe.",
        )

    # Priority 3: Anxiety
    if context.emotional_state == "anxious":
        return DecisionResult(
            action="grounding_exercise",
            params={"type": "breathing"},
            reasoning="Noticing some anxiety. A quick grounding exercise might help.",
        )

    # Priority 4: Low energy / re-engagement
    if context.emotional_state == "low" or context.energy_level == "low":
        return DecisionResult(
            action="suggest_small_task",
            reasoning="Energy seems low. Starting with something tiny can build momentum.",
        )

    # Priority 5: Returning after absence (anti-failure system)
    if context.last_activity_hours > 24:
        return DecisionResult(
            action="welcome_back",
            params={"recovery_xp": 15},
            reasoning="Welcome back! No judgment — every comeback earns XP.",
        )

    # Priority 6: No pending tasks
    if context.tasks_pending == 0:
        return DecisionResult(
            action="suggest_new_task",
            reasoning="All tasks are done! Want to add something new?",
        )

    # Priority 7: Good state — suggest main task
    if context.emotional_state in ("focused", "energized", "calm"):
        return DecisionResult(
            action="suggest_main_task",
            reasoning="You're in a good headspace. Let's tackle something meaningful.",
        )

    # Default: chat
    return DecisionResult(
        action="open_chat",
        reasoning="Let's check in. How are you feeling right now?",
    )
