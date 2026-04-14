"""
ADHDer — Gamification Routes
XP status, history
"""

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db import get_db
from app.models import User, XPLog
from app.schemas import XPStatusResponse, XPHistoryResponse, XPLogResponse
from app.core.security import get_current_user
from app.core.gamification_engine import (
    calculate_level, xp_for_level, xp_to_next_level, get_today_xp,
)

router = APIRouter(prefix="/me", tags=["gamification"])


@router.get("/xp", response_model=XPStatusResponse)
async def get_xp_status(user: User = Depends(get_current_user)):
    level = calculate_level(user.xp)
    return XPStatusResponse(
        current_xp=user.xp,
        level=level,
        xp_to_next_level=xp_to_next_level(user.xp),
        next_level_xp=xp_for_level(level + 1),
    )


@router.get("/xp/history", response_model=XPHistoryResponse)
async def get_xp_history(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(XPLog)
        .where(XPLog.user_id == user.id)
        .order_by(XPLog.timestamp.desc())
        .limit(50)
    )
    logs = result.scalars().all()
    today_xp = await get_today_xp(db, user.id)

    return XPHistoryResponse(
        logs=[
            XPLogResponse(
                id=log.id,
                action=log.action,
                xp_amount=log.xp_amount,
                timestamp=log.timestamp,
            )
            for log in logs
        ],
        total_today=today_xp,
    )
