"""
ADHDer — Emotion Engine
Hybrid emotion detection: rule-based + AI-enhanced
Per Architecture: sentiment analysis, emotional classification, state tracking
"""

import re
from typing import Tuple

# Emotion keywords for rule-based detection
EMOTION_KEYWORDS = {
    "overwhelmed": [
        "overwhelmed", "too much", "can't handle", "drowning", "stressed out",
        "everything is", "falling apart", "behind on everything", "impossible",
    ],
    "anxious": [
        "anxious", "worried", "nervous", "panic", "scared", "afraid",
        "what if", "can't stop thinking", "racing thoughts", "uneasy",
    ],
    "low": [
        "tired", "exhausted", "no energy", "don't want to", "pointless",
        "giving up", "can't do this", "nothing works", "worthless", "hopeless",
    ],
    "focused": [
        "focused", "in the zone", "productive", "flow", "getting things done",
        "making progress", "on track", "locked in",
    ],
    "energized": [
        "excited", "motivated", "energized", "pumped", "ready", "let's go",
        "can't wait", "hyped",
    ],
    "calm": [
        "okay", "fine", "good", "calm", "relaxed", "peaceful", "content",
        "alright", "doing well",
    ],
}

# Risk keywords (triggers safety system)
RISK_KEYWORDS = [
    "kill myself", "suicide", "want to die", "end it all", "self harm",
    "hurt myself", "not worth living", "better off dead",
]


def detect_emotion(message: str) -> Tuple[str, float]:
    """
    Detect emotional state from message text.
    Returns (emotion_state, confidence).
    Rule-based for speed; AI enhancement can be added later.
    """
    text = message.lower().strip()

    # Check for risk first
    for keyword in RISK_KEYWORDS:
        if keyword in text:
            return "risk", 0.9

    # Score each emotion
    scores = {}
    for emotion, keywords in EMOTION_KEYWORDS.items():
        score = 0
        for keyword in keywords:
            if keyword in text:
                score += 1
        if score > 0:
            scores[emotion] = score

    if not scores:
        return "calm", 0.3  # Default with low confidence

    # Return highest scoring emotion
    best_emotion = max(scores, key=scores.get)
    confidence = min(scores[best_emotion] / 3.0, 1.0)  # Normalize

    return best_emotion, confidence


def get_emotion_color(emotion: str) -> str:
    """Map emotion to theme color for UI."""
    color_map = {
        "calm": "#4ECDC4",
        "focused": "#7B6EF6",
        "overwhelmed": "#FF8A65",
        "low": "#78909C",
        "anxious": "#FFD54F",
        "energized": "#66BB6A",
        "risk": "#EF5350",
    }
    return color_map.get(emotion, "#9B97B0")
