"""
ADHDer — Gamification Engine
XP calculation, level updates, anti-failure system
Per Blueprint: level = int(sqrt(total_xp / 50))
"""

import math
from datetime import datetime
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.models import User, XPLog


# XP values per Blueprint
XP_MAP = {
    "start_task": 5,
    "complete_step": 10,
    "complete_task": 25,
    "recovery": 15,
    "cbt_complete": 20,
    "assessment_complete": 30,
    "quest_complete": 50,
}


def calculate_level(total_xp: int) -> int:
    """Level formula per Blueprint: level = int(sqrt(totalXP / 50))"""
    return int(math.sqrt(total_xp / 50))


def xp_for_level(level: int) -> int:
    """XP required to reach a given level."""
    return level * level * 50


def xp_to_next_level(total_xp: int) -> int:
    """XP remaining to reach the next level."""
    current = calculate_level(total_xp)
    return xp_for_level(current + 1) - total_xp


async def award_xp(
    db: AsyncSession,
    user: User,
    action: str,
    custom_amount: int = None,
) -> dict:
    """
    Award XP to user and update level.
    Returns {xp_awarded, new_total, new_level, leveled_up}.
    """
    xp_amount = custom_amount if custom_amount is not None else XP_MAP.get(action, 0)
    if xp_amount <= 0:
        return {"xp_awarded": 0, "new_total": user.xp, "new_level": user.level, "leveled_up": False}

    old_level = user.level
    user.xp += xp_amount
    user.level = calculate_level(user.xp)
    leveled_up = user.level > old_level

    # Log the XP transaction
    log = XPLog(
        user_id=user.id,
        action=action,
        xp_amount=xp_amount,
    )
    db.add(log)

    return {
        "xp_awarded": xp_amount,
        "new_total": user.xp,
        "new_level": user.level,
        "leveled_up": leveled_up,
    }


async def get_today_xp(db: AsyncSession, user_id: str) -> int:
    """Get total XP earned today."""
    today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    result = await db.execute(
        select(func.coalesce(func.sum(XPLog.xp_amount), 0))
        .where(XPLog.user_id == user_id)
        .where(XPLog.timestamp >= today_start)
    )
    return result.scalar()
