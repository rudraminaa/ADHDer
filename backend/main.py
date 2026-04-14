"""
ADHDer — FastAPI Application Entry Point
Backend-driven adaptive loop for ADHD support
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.db import init_db
from app.api.router import api_router

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup: create tables. Shutdown: cleanup."""
    print(f"🧠 {settings.APP_NAME} backend starting...")
    await init_db()
    print("✅ Database tables ready")
    yield
    print(f"👋 {settings.APP_NAME} backend shutting down")


app = FastAPI(
    title=settings.APP_NAME,
    description="AI-powered ADHD support system — backend API",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS for React Native
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount all API routes
app.include_router(api_router)


@app.get("/")
async def health():
    return {
        "status": "healthy",
        "app": settings.APP_NAME,
        "version": "1.0.0",
    }


@app.get("/api/health")
async def api_health():
    return {"status": "ok", "ai_configured": bool(settings.GROQ_API_KEY)}
