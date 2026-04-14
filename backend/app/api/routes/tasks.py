"""
ADHDer — Task Routes
CRUD + AI decomposition + step toggling
"""

import json
import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db import get_db
from app.models import User, Task
from app.schemas import (
    CreateTaskRequest, TaskResponse, MicroStepSchema,
    UpdateTaskRequest, UpdateStepRequest,
)
from app.core.security import get_current_user
from app.core.gamification_engine import award_xp
from app.ai import get_ai_provider, SYSTEM_PROMPTS

router = APIRouter(prefix="/tasks", tags=["tasks"])


def task_to_response(task: Task) -> TaskResponse:
    steps = task.micro_steps or []
    return TaskResponse(
        id=task.id,
        user_id=task.user_id,
        title=task.title,
        description=task.description or "",
        status=task.status,
        difficulty=task.difficulty,
        micro_steps=[MicroStepSchema(**s) for s in steps],
        xp_value=task.xp_value,
        created_at=task.created_at,
        completed_at=task.completed_at,
    )


@router.get("", response_model=dict)
async def list_tasks(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Task)
        .where(Task.user_id == user.id)
        .where(Task.status != "archived")
        .order_by(Task.created_at.desc())
    )
    tasks = result.scalars().all()
    return {"tasks": [task_to_response(t) for t in tasks]}


@router.post("", response_model=dict)
async def create_task(
    data: CreateTaskRequest,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    task = Task(
        user_id=user.id,
        title=data.title,
        description=data.description or "",
    )
    db.add(task)
    await db.flush()

    # Award XP for starting a task
    xp_result = await award_xp(db, user, "start_task")

    return {
        "task": task_to_response(task),
        "xp_awarded": xp_result["xp_awarded"],
    }


@router.get("/{task_id}", response_model=dict)
async def get_task(
    task_id: str,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Task).where(Task.id == task_id, Task.user_id == user.id)
    )
    task = result.scalar_one_or_none()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return {"task": task_to_response(task)}


@router.patch("/{task_id}", response_model=dict)
async def update_task(
    task_id: str,
    data: UpdateTaskRequest,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Task).where(Task.id == task_id, Task.user_id == user.id)
    )
    task = result.scalar_one_or_none()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    xp_awarded = 0

    if data.status:
        old_status = task.status
        task.status = data.status

        if data.status == "completed" and old_status != "completed":
            from datetime import datetime
            task.completed_at = datetime.utcnow()
            xp_result = await award_xp(db, user, "complete_task")
            xp_awarded = xp_result["xp_awarded"]

    if data.title:
        task.title = data.title

    return {"task": task_to_response(task), "xp_awarded": xp_awarded}


@router.post("/{task_id}/decompose", response_model=dict)
async def decompose_task(
    task_id: str,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Task).where(Task.id == task_id, Task.user_id == user.id)
    )
    task = result.scalar_one_or_none()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    # Use AI to decompose
    ai = get_ai_provider()
    messages = [
        {"role": "system", "content": SYSTEM_PROMPTS["task_decompose"]},
        {"role": "user", "content": f"Break this task into micro-steps: {task.title}"},
    ]
    response = await ai.generate(messages, temperature=0.3)

    # Parse AI response
    try:
        step_titles = json.loads(response)
        if not isinstance(step_titles, list):
            step_titles = [response]
    except json.JSONDecodeError:
        # Fallback: split by newlines
        step_titles = [
            line.strip().lstrip("0123456789.-) ")
            for line in response.split("\n")
            if line.strip() and len(line.strip()) > 3
        ]

    # Create micro-steps
    micro_steps = [
        {
            "id": str(uuid.uuid4())[:8],
            "title": title,
            "completed": False,
            "order": i,
        }
        for i, title in enumerate(step_titles[:7])  # Max 7 steps
    ]

    task.micro_steps = micro_steps
    task.status = "active"

    # Set difficulty based on step count
    if len(micro_steps) <= 3:
        task.difficulty = "easy"
        task.xp_value = 15
    elif len(micro_steps) <= 5:
        task.difficulty = "medium"
        task.xp_value = 25
    else:
        task.difficulty = "hard"
        task.xp_value = 40

    return {
        "task": task_to_response(task),
        "micro_steps": micro_steps,
    }


@router.patch("/{task_id}/steps/{step_index}", response_model=dict)
async def toggle_step(
    task_id: str,
    step_index: int,
    data: UpdateStepRequest,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Task).where(Task.id == task_id, Task.user_id == user.id)
    )
    task = result.scalar_one_or_none()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    steps = task.micro_steps or []
    if step_index < 0 or step_index >= len(steps):
        raise HTTPException(status_code=400, detail="Invalid step index")

    xp_awarded = 0
    was_completed = steps[step_index]["completed"]
    steps[step_index]["completed"] = data.completed

    # Award XP for completing a step (not for unchecking)
    if data.completed and not was_completed:
        xp_result = await award_xp(db, user, "complete_step")
        xp_awarded = xp_result["xp_awarded"]

    # Check if all steps are done
    all_done = all(s["completed"] for s in steps)
    if all_done and task.status != "completed":
        from datetime import datetime
        task.status = "completed"
        task.completed_at = datetime.utcnow()
        complete_result = await award_xp(db, user, "complete_task")
        xp_awarded += complete_result["xp_awarded"]

    task.micro_steps = steps

    return {"task": task_to_response(task), "xp_awarded": xp_awarded}
