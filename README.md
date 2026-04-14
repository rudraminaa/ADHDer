# 🧠 ADHDer

**AI-powered, clinical-grade, gamified behavioral support for ADHD — Android app.**

ADHDer is a personal ADHD companion that combines conversational AI, clinical intervention frameworks (CBT, ASRS, PHQ-9, GAD-7), and a gamification system to help you break tasks into tiny steps, manage emotions, and build momentum — without shame or pressure.

---

## ✨ Core Features

| Feature | Description |
|---------|-------------|
| 💬 **AI Chat** | Warm, ADHD-aware conversational companion powered by Groq (LLaMA 3.3 70B) |
| 🧩 **Task Decomposition** | AI breaks any task into 3–7 atomic micro-steps you can actually start |
| 🎮 **XP & Leveling** | Earn XP for every action — start task (+5), step (+10), complete (+25) |
| 🌱 **Anti-Failure System** | No streak penalties. Every comeback earns recovery XP (+15) |
| 🧘 **CBT Exercises** | Cognitive restructuring and behavioral activation modules |
| 📋 **Clinical Assessments** | ASRS, PHQ-9, GAD-7 with deterministic scoring |
| 🛡️ **Safety System** | Risk keyword detection with non-intrusive support prompts |
| 📊 **Insights Dashboard** | Focus trends, energy cycles, weekly summaries |

---

## 🏗️ Architecture

```
[Android App (React Native / Expo)]
        ↓
[FastAPI Backend]
        ↓
 ┌──────────┬──────────┬──────────┐
 ↓          ↓          ↓          ↓
Groq AI   PostgreSQL   Decision   Gamification
(LLM)     (Data)       Engine     Engine
```

**Core Loop:** `Input → Emotion → Decision → Action → Reward → Adapt`

All decision-making is deterministic (backend). AI is used **only** for text generation, task decomposition, and CBT responses.

---

## 📁 Project Structure

```
adhder/
├── mobile/                    # React Native (Expo) Android app
│   ├── src/
│   │   ├── theme/             # Design system tokens (dark theme)
│   │   ├── components/ui/     # Reusable UI primitives
│   │   ├── components/gamification/  # XP popup, skill tree
│   │   ├── screens/           # All app screens
│   │   ├── stores/            # Zustand state management
│   │   ├── api/               # API client + endpoint wrappers
│   │   ├── utils/             # XP formula, assessment scoring
│   │   └── types/             # TypeScript type definitions
│   └── App.tsx
│
├── backend/                   # FastAPI Python backend
│   ├── app/
│   │   ├── api/routes/        # Auth, Chat, Tasks, Gamification
│   │   ├── core/              # Emotion, Decision, Gamification engines
│   │   ├── ai/                # Groq provider + system prompts
│   │   ├── models/            # SQLAlchemy ORM models
│   │   ├── schemas/           # Pydantic request/response schemas
│   │   └── db/                # Async database connection
│   └── main.py
│
├── Architecture.md            # Cloud architecture spec
├── Blueprint.md               # System blueprint (14 modules)
└── Design.md                  # UI/UX design blueprint
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **Python** ≥ 3.11
- **PostgreSQL** ≥ 15
- **Android device/emulator** (or Expo Go app)
- **Groq API key** — [Get one free](https://console.groq.com)

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Configure environment
copy .env.example .env       # Windows
# cp .env.example .env       # macOS/Linux

# Edit .env with your GROQ_API_KEY and DATABASE_URL

# Run the server
uvicorn main:app --reload --port 8000
```

The API docs will be available at `http://localhost:8000/docs`.

### Frontend Setup

```bash
cd mobile

# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Press 'a' to open on Android emulator
# Or scan QR code with Expo Go app on your phone
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#0D0D12` (deep dark) |
| Surface | `#1A1A26` / `#222233` |
| Primary Accent | `#7B6EF6` (soft purple) |
| Success | `#4ECDC4` (teal) |
| Energy | `#FF8A65` (warm coral) |
| Animations | 200–400ms, spring physics |
| Grid | 4px base spacing |

**Design Principles:** Dark theme · Low contrast · Minimal layout · State-aware UI · Low cognitive load

---

## 🧮 Gamification Formula

```
Level = floor(√(totalXP / 50))
```

| Action | XP |
|--------|-----|
| Start task | +5 |
| Complete step | +10 |
| Complete task | +25 |
| Recovery (return after absence) | +15 |
| CBT exercise | +20 |
| Assessment | +30 |

**Anti-failure:** No streak penalties. Re-engagement is always rewarded.

---

## 🧠 AI Usage Policy

AI (Groq/LLaMA) is used **only** for:
- ✅ Chat responses (ADHD coaching)
- ✅ Task decomposition into micro-steps
- ✅ CBT cognitive restructuring prompts

AI is **never** used for:
- ❌ Scoring / XP calculation
- ❌ System decisions
- ❌ Risk assessment (deterministic rules only)

---

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/refresh` | Refresh JWT |
| POST | `/api/auth/onboarding` | Submit survey |
| POST | `/api/chat` | Send message (full pipeline) |
| GET | `/api/chat/history` | Chat history |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks/{id}/decompose` | AI micro-step breakdown |
| PATCH | `/api/tasks/{id}` | Update task |
| PATCH | `/api/tasks/{id}/steps/{i}` | Toggle step |
| GET | `/api/me/xp` | XP status |
| GET | `/api/me/xp/history` | XP log |

---

## 🗺️ Roadmap

- [x] **Phase 1** — Chat + Tasks + XP system
- [ ] **Phase 2** — Recommendation engine + emotion tracking
- [ ] **Phase 3** — Clinical modules (CBT, assessments, safety)
- [ ] **Phase 4** — Skill tree, quests, gamification expansion
- [ ] **Phase 5** — Cloud deployment + analytics

---

## 📄 License

Personal project. Not intended for distribution.

---

<p align="center">Built with 💜 for ADHD brains</p>
