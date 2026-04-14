"""
ADHDer — AI Provider Layer
Abstract interface + Groq implementation
AI is used ONLY for generation, not control logic (per Architecture.md)
"""

from abc import ABC, abstractmethod
from typing import List, Dict, Optional
from groq import Groq, AsyncGroq
from app.config import get_settings

settings = get_settings()


class AIProvider(ABC):
    @abstractmethod
    async def generate(
        self,
        messages: List[Dict[str, str]],
        max_tokens: int = 500,
        temperature: float = 0.7,
    ) -> str:
        pass


class GroqProvider(AIProvider):
    def __init__(self):
        self.client = AsyncGroq(api_key=settings.GROQ_API_KEY)
        self.model = "llama-3.3-70b-versatile"

    async def generate(
        self,
        messages: List[Dict[str, str]],
        max_tokens: int = 500,
        temperature: float = 0.7,
    ) -> str:
        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                max_tokens=max_tokens,
                temperature=temperature,
            )
            return response.choices[0].message.content
        except Exception as e:
            # Fallback to a helpful default
            return f"I'm having a moment — my AI brain needs a quick restart. In the meantime, take a deep breath. You're doing great. (Error: {str(e)[:50]})"


# System prompts for different contexts
SYSTEM_PROMPTS = {
    "chat": """You are an ADHD support companion. You are warm, understanding, and non-judgmental. 
You understand ADHD deeply and know that:
- Executive dysfunction is real, not laziness
- Emotional dysregulation is part of ADHD
- Small wins matter enormously
- Shame and guilt are counterproductive

Your style:
- Use short, clear sentences (ADHD-friendly)
- Validate feelings before suggesting actions
- Offer ONE actionable suggestion at a time
- Never say "just do it" or minimize struggles
- Celebrate every effort, no matter how small
- Use encouraging, warm tone

Keep responses under 150 words.""",

    "task_decompose": """You are a task decomposition specialist for someone with ADHD.
Given a task, break it into 3-7 atomic micro-steps.

Rules:
- Each step must be a single, concrete action
- Steps should take 2-10 minutes each
- Start with the easiest step to build momentum
- Use clear, action-oriented language (start with a verb)
- Include a "prep" step if needed (like "open the document")

Return ONLY a JSON array of step titles. No numbering, no explanation.
Example: ["Open the project folder", "Read the first section", "Write 3 bullet points"]""",

    "cbt": """You are a CBT (Cognitive Behavioral Therapy) assistant specializing in ADHD.
Help the user identify and reframe negative thought patterns.

Approach:
1. Acknowledge the thought/feeling
2. Ask what evidence supports it
3. Suggest a balanced alternative thought
4. Recommend a small behavioral experiment

Be gentle and warm. Never dismiss feelings. Keep responses under 100 words.""",
}


def get_ai_provider() -> AIProvider:
    """Get configured AI provider."""
    if settings.GROQ_API_KEY:
        return GroqProvider()
    raise ValueError("No AI provider configured. Set GROQ_API_KEY in .env")
