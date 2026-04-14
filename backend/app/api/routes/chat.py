"""
ADHDer — Chat Route
POST /chat — Full pipeline: message → emotion → decision → AI → XP → response
"""

import json
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db import get_db
from app.models import User, ChatMessage, EmotionalState
from app.schemas import ChatRequest, ChatResponse, ChatMessageResponse
from app.core.security import get_current_user
from app.core.emotion_engine import detect_emotion
from app.core.decision_engine import decision_engine, DecisionContext
from app.core.gamification_engine import award_xp
from app.ai import get_ai_provider, SYSTEM_PROMPTS

router = APIRouter(tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
async def chat(
    data: ChatRequest,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    # Step 1: Detect emotion
    emotion, confidence = detect_emotion(data.message)

    # Step 2: Log emotional state
    emotion_log = EmotionalState(
        user_id=user.id,
        state=emotion if emotion != "risk" else "low",
        confidence=confidence,
    )
    db.add(emotion_log)

    # Step 3: Run decision engine
    context = DecisionContext(
        emotional_state=emotion,
        risk_level="high" if emotion == "risk" else "none",
    )
    decision = decision_engine(context)

    # Step 4: Select system prompt based on decision
    if decision.action == "cbt_intervention":
        system_prompt = SYSTEM_PROMPTS["cbt"]
        msg_type = "cbt_prompt"
    elif decision.action == "safety_intervention":
        system_prompt = SYSTEM_PROMPTS["chat"] + "\n\nIMPORTANT: The user may be in distress. Be extra gentle and suggest professional resources."
        msg_type = "safety"
    else:
        system_prompt = SYSTEM_PROMPTS["chat"]
        msg_type = "chat"

    # Step 5: Generate AI response
    ai = get_ai_provider()
    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": data.message},
    ]
    ai_response = await ai.generate(messages)

    # Step 6: Save messages
    user_msg = ChatMessage(
        user_id=user.id,
        role="user",
        content=data.message,
        emotion_detected=emotion,
    )
    ai_msg = ChatMessage(
        user_id=user.id,
        role="assistant",
        content=ai_response,
        metadata_={"type": msg_type, "reasoning": decision.reasoning},
    )
    db.add(user_msg)
    db.add(ai_msg)
    await db.flush()

    # Step 7: Award XP for engagement (no XP for risk situations)
    xp_result = None
    if emotion != "risk":
        xp_result = await award_xp(db, user, "chat_engagement", custom_amount=2)

    return ChatResponse(
        message=ChatMessageResponse(
            id=ai_msg.id,
            role="assistant",
            content=ai_response,
            emotion_detected=emotion,
            timestamp=ai_msg.timestamp,
            metadata=ai_msg.metadata_,
        ),
        emotion_detected=emotion,
        xp_awarded=xp_result["xp_awarded"] if xp_result else None,
        recommendation=decision.to_dict() if decision.action != "open_chat" else None,
    )


@router.get("/chat/history")
async def chat_history(
    limit: int = 50,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    from sqlalchemy import select

    result = await db.execute(
        select(ChatMessage)
        .where(ChatMessage.user_id == user.id)
        .order_by(ChatMessage.timestamp.desc())
        .limit(limit)
    )
    messages = result.scalars().all()

    return {
        "messages": [
            ChatMessageResponse(
                id=m.id,
                role=m.role,
                content=m.content,
                emotion_detected=m.emotion_detected,
                timestamp=m.timestamp,
                metadata=m.metadata_,
            )
            for m in reversed(messages)
        ]
    }
