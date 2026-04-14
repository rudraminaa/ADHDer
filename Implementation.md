# ADHDer — Implementation Plan

## Goal

Build a production-quality **React Native Android app** with a **FastAPI backend** that implements the full ADHDer system: an AI-powered, clinical-grade, gamified behavioral support tool for ADHD.

The system follows the core adaptive loop defined in the blueprints:

> **Capture → Understand → Intervene → Reward → Adapt**

---

## User Review Required

> [!IMPORTANT]
> **React Native Expo vs CLI** — This plan uses **Expo (SDK 52+)** with the `expo-dev-client` for Android builds. Expo dramatically simplifies the build pipeline while still allowing native modules. If you need bare React Native CLI instead, flag this before we begin.

> [!IMPORTANT]
> **AI Provider** — The plan uses **Groq** as the primary LLM provider (free tier, fast inference) with an **OpenAI-compatible fallback**. You'll need at least one API key before Phase 1 is complete.

> [!WARNING]
> **Backend Hosting** — The plan targets **Render free tier** for the FastAPI backend + PostgreSQL. Free tier has cold starts (~30s after 15 min idle). If this is unacceptable, consider Railway or a paid Render tier.

> [!IMPORTANT]
> **Figma Design** — Your Design.md references a [Figma file](https://www.figma.com/design/wJ2ZsncwoYsbnWVlMrURjL/Untitled?node-id=2-1007&t=prZwBZuMcuvNjyL0-1). I'll align the design system tokens to the Figma, but confirm if there are specific component styles I should match exactly.

---

## Tech Stack Summary

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Mobile App | React Native + Expo (Android only) | Fast iteration, OTA updates, single-platform focus |
| Navigation | React Navigation v7 | Industry standard, deep linking support |
| State Mgmt | Zustand + React Query | Lightweight (Zustand) + server-state caching (React Query) |
| Local Storage | AsyncStorage + MMKV | MMKV for performance-critical reads, AsyncStorage for compatibility |
| Animations | React Native Reanimated 3 | 60fps native-driver animations per Design Blueprint specs |
| Backend | FastAPI (Python 3.11+) | Async, fast, typed — matches Architecture.md |
| Database | PostgreSQL 15 | Structured data per Architecture schema |
| Cache | Redis (optional, Phase 5) | Response caching for optimization |
| AI | Groq (primary) / OpenAI (fallback) | Fast inference, free tier available |
| Auth | JWT (access + refresh tokens) | Per Architecture security spec |
| Deployment | Render (free tier) | Backend + managed PostgreSQL |

---

## Project Structure

### Frontend — `adhder/mobile/`

```
mobile/
├── app.json
├── App.tsx
├── babel.config.js
├── package.json
├── tsconfig.json
│
├── src/
│   ├── app/                      # Entry point & providers
│   │   ├── index.tsx
│   │   └── providers.tsx
│   │
│   ├── navigation/
│   │   ├── RootNavigator.tsx     # Tab + Stack setup
│   │   ├── types.ts              # Navigation type defs
│   │   └── linking.ts            # Deep link config
│   │
│   ├── screens/
│   │   ├── onboarding/
│   │   │   ├── WelcomeScreen.tsx
│   │   │   ├── AssessmentScreen.tsx    # Initial ASRS intake
│   │   │   └── GoalSetupScreen.tsx
│   │   │
│   │   ├── home/
│   │   │   └── HomeScreen.tsx          # Recommendation + Task + XP + Mood
│   │   │
│   │   ├── chat/
│   │   │   └── ChatScreen.tsx          # AI conversational interface
│   │   │
│   │   ├── tasks/
│   │   │   ├── TaskListScreen.tsx
│   │   │   ├── TaskDetailScreen.tsx    # Micro-step focus mode
│   │   │   └── FocusModeScreen.tsx     # Single-task deep work
│   │   │
│   │   ├── clinical/
│   │   │   ├── ClinicalHubScreen.tsx
│   │   │   ├── AssessmentScreen.tsx    # ASRS / PHQ-9 / GAD-7
│   │   │   ├── CBTExerciseScreen.tsx
│   │   │   └── SafetyScreen.tsx        # Crisis resources
│   │   │
│   │   ├── progress/
│   │   │   ├── ProgressScreen.tsx      # XP, level, skill tree
│   │   │   └── InsightsScreen.tsx      # Trends, patterns
│   │   │
│   │   └── settings/
│   │       └── SettingsScreen.tsx
│   │
│   ├── components/
│   │   ├── ui/                         # Design system primitives
│   │   │   ├── Text.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Skeleton.tsx
│   │   │
│   │   ├── chat/
│   │   │   ├── MessageBubble.tsx
│   │   │   ├── ChatInput.tsx
│   │   │   ├── TypingIndicator.tsx
│   │   │   └── CBTPromptCard.tsx
│   │   │
│   │   ├── tasks/
│   │   │   ├── TaskCard.tsx
│   │   │   ├── MicroStepItem.tsx
│   │   │   ├── DifficultyBadge.tsx
│   │   │   └── XPPreview.tsx
│   │   │
│   │   ├── gamification/
│   │   │   ├── XPBar.tsx
│   │   │   ├── LevelIndicator.tsx
│   │   │   ├── SkillTreeNode.tsx
│   │   │   ├── QuestCard.tsx
│   │   │   └── XPPopup.tsx            # Animated XP award toast
│   │   │
│   │   ├── home/
│   │   │   ├── RecommendationCard.tsx
│   │   │   ├── CurrentTaskWidget.tsx
│   │   │   ├── MoodIndicator.tsx
│   │   │   └── QuickActionBar.tsx
│   │   │
│   │   ├── clinical/
│   │   │   ├── AssessmentQuestion.tsx
│   │   │   ├── ScoreResult.tsx
│   │   │   ├── CBTCard.tsx
│   │   │   └── SafetyBanner.tsx
│   │   │
│   │   └── insights/
│   │       ├── TrendChart.tsx
│   │       ├── EnergyCycleGraph.tsx
│   │       └── WeeklySummaryCard.tsx
│   │
│   ├── stores/                         # Zustand stores
│   │   ├── useAuthStore.ts
│   │   ├── useUserStore.ts
│   │   ├── useTaskStore.ts
│   │   ├── useChatStore.ts
│   │   ├── useEmotionStore.ts
│   │   └── useGameStore.ts
│   │
│   ├── api/                            # React Query + fetch layer
│   │   ├── client.ts                   # Axios/fetch instance with JWT
│   │   ├── auth.ts
│   │   ├── chat.ts
│   │   ├── tasks.ts
│   │   ├── assessments.ts
│   │   ├── gamification.ts
│   │   └── insights.ts
│   │
│   ├── hooks/
│   │   ├── useChat.ts
│   │   ├── useTasks.ts
│   │   ├── useXP.ts
│   │   ├── useAssessment.ts
│   │   └── useEmotionState.ts
│   │
│   ├── theme/
│   │   ├── colors.ts                   # Dark theme palette
│   │   ├── typography.ts               # Font scale
│   │   ├── spacing.ts                  # 4px grid
│   │   ├── shadows.ts
│   │   ├── animations.ts              # Duration presets (200-400ms)
│   │   └── index.ts                   # Combined theme export
│   │
│   ├── utils/
│   │   ├── xp.ts                      # level = sqrt(totalXP / 50)
│   │   ├── assessment.ts              # Scoring logic
│   │   ├── formatting.ts
│   │   └── storage.ts                 # MMKV helpers
│   │
│   └── types/
│       ├── api.ts
│       ├── models.ts                  # User, Task, Emotion, etc.
│       └── navigation.ts
│
└── assets/
    ├── fonts/
    ├── icons/
    └── images/
```

---

### Backend — `adhder/backend/`

```
backend/
├── main.py                            # FastAPI app entry
├── requirements.txt
├── Procfile                           # Render deployment
├── .env.example
│
├── app/
│   ├── __init__.py
│   ├── config.py                      # Settings via pydantic-settings
│   │
│   ├── api/
│   │   ├── __init__.py
│   │   ├── deps.py                    # Dependency injection (DB, auth)
│   │   ├── router.py                  # Main router aggregator
│   │   │
│   │   └── routes/
│   │       ├── auth.py                # POST /auth/register, /auth/login, /auth/refresh
│   │       ├── chat.py                # POST /chat
│   │       ├── tasks.py               # POST /tasks, GET /tasks, POST /tasks/{id}/decompose
│   │       ├── assessments.py         # POST /assessments, GET /assessments
│   │       ├── cbt.py                 # POST /cbt/session, GET /cbt/exercises
│   │       ├── gamification.py        # GET /xp, GET /level, GET /quests
│   │       ├── insights.py            # GET /insights
│   │       └── risk.py                # POST /risk-check
│   │
│   ├── core/
│   │   ├── __init__.py
│   │   ├── security.py                # JWT creation/verification
│   │   ├── decision_engine.py         # Central controller
│   │   ├── emotion_engine.py          # Sentiment + classification
│   │   ├── task_engine.py             # Decomposition + adaptive difficulty
│   │   ├── clinical_engine.py         # CBT delivery + assessment scoring
│   │   ├── gamification_engine.py     # XP, levels, quests, anti-failure
│   │   ├── recommendation_engine.py   # Next-best-action logic
│   │   ├── risk_engine.py             # Risk detection + escalation
│   │   ├── feedback_engine.py         # Behavior model updates
│   │   └── pattern_engine.py          # Trend analysis (Phase 4)
│   │
│   ├── ai/
│   │   ├── __init__.py
│   │   ├── provider.py                # Abstract AI interface
│   │   ├── groq_provider.py           # Groq implementation
│   │   ├── openai_provider.py         # OpenAI fallback
│   │   └── prompts.py                 # System prompts for each context
│   │
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py                    # SQLAlchemy User model
│   │   ├── task.py                    # Task + micro-steps
│   │   ├── emotion.py                 # Emotional state logs
│   │   ├── assessment.py              # ASRS, PHQ-9, GAD-7 results
│   │   ├── xp_log.py                 # XP transaction log
│   │   ├── chat_message.py           # Conversation history
│   │   └── quest.py                  # Daily/weekly/adaptive quests
│   │
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── auth.py                    # Pydantic request/response
│   │   ├── chat.py
│   │   ├── task.py
│   │   ├── assessment.py
│   │   ├── gamification.py
│   │   └── insight.py
│   │
│   └── db/
│       ├── __init__.py
│       ├── database.py                # AsyncSession factory
│       └── migrations/                # Alembic migrations
│           └── ...
```

---

## Design System Tokens

Derived from [Design.md](file:///c:/Users/rudra/Downloads/tinkering/adhder/Design.md) design language:

```typescript
// theme/colors.ts — Dark theme, low contrast, soft palette
export const colors = {
  // Backgrounds
  bg: {
    primary:   '#0D0D12',    // Deep dark base
    secondary: '#16161F',    // Card backgrounds
    tertiary:  '#1E1E2A',    // Elevated surfaces
    overlay:   'rgba(0,0,0,0.6)',
  },

  // Surfaces
  surface: {
    default:  '#1A1A26',
    elevated: '#222233',
    muted:    '#2A2A3A',
  },

  // Accent — soft, calming (ADHD-friendly)
  accent: {
    primary:   '#7B6EF6',    // Soft purple — main actions
    secondary: '#4ECDC4',    // Teal — success/completion
    tertiary:  '#FF8A65',    // Warm coral — energy/tasks
    warning:   '#FFD54F',    // Soft amber — caution
    danger:    '#EF5350',    // Risk/safety
  },

  // Text — low contrast per spec
  text: {
    primary:   '#E8E6F0',
    secondary: '#9B97B0',
    muted:     '#6B6880',
    inverse:   '#0D0D12',
  },

  // Gamification
  xp: {
    bar:       '#7B6EF6',
    glow:      'rgba(123,110,246,0.3)',
    levelUp:   '#4ECDC4',
  },

  // Emotion states
  mood: {
    calm:        '#4ECDC4',
    focused:     '#7B6EF6',
    overwhelmed: '#FF8A65',
    low:         '#78909C',
    anxious:     '#FFD54F',
  },
};

// theme/spacing.ts — 4px grid system
export const spacing = {
  xs: 4,  sm: 8,  md: 16,  lg: 24,  xl: 32,  xxl: 48,
};

// theme/animations.ts — 200-400ms per Design Blueprint
export const animations = {
  fast:    200,   // Micro-interactions
  normal:  300,   // Screen transitions
  slow:    400,   // Complex animations
  spring:  { damping: 15, stiffness: 150 },
};
```

---

## Proposed Changes — Phased Implementation

### Phase 1 — Core Foundation (Chat + Tasks + Basic XP)

> Matches Blueprint Roadmap Phase 1. This gets the core loop working end-to-end.

---

#### Backend Foundation

##### [NEW] [requirements.txt](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/requirements.txt)
Core Python dependencies: `fastapi`, `uvicorn`, `sqlalchemy[asyncio]`, `asyncpg`, `alembic`, `pydantic-settings`, `python-jose[cryptography]`, `passlib[bcrypt]`, `httpx`, `groq`.

##### [NEW] [main.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/main.py)
FastAPI app with CORS middleware, lifespan handler for DB connection pool, and router mounting. Health check at `GET /`.

##### [NEW] [app/config.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/config.py)
Pydantic `Settings` class loading from `.env`: `DATABASE_URL`, `GROQ_API_KEY`, `OPENAI_API_KEY`, `JWT_SECRET`, `JWT_ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES`.

##### [NEW] [app/db/database.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/db/database.py)
Async SQLAlchemy engine + `AsyncSession` factory. `get_db()` dependency for route injection.

##### [NEW] [app/models/](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/models/)
SQLAlchemy models matching Architecture.md schema:
- `User`: id, email, password_hash, xp, level, created_at
- `Task`: id, user_id, title, description, status (pending/active/completed), difficulty, micro_steps (JSON), xp_value
- `ChatMessage`: id, user_id, role (user/assistant), content, emotion_detected, timestamp
- `EmotionalState`: id, user_id, state, confidence, timestamp
- `XPLog`: id, user_id, action, xp_amount, timestamp

##### [NEW] [app/core/security.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/security.py)
JWT access/refresh token creation, password hashing with bcrypt, `get_current_user` dependency.

##### [NEW] [app/api/routes/auth.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/api/routes/auth.py)
- `POST /auth/register` — Create user, return tokens
- `POST /auth/login` — Validate credentials, return tokens
- `POST /auth/refresh` — Refresh access token

---

##### [NEW] [app/ai/provider.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/ai/provider.py)
Abstract `AIProvider` base class with `generate(prompt, context, max_tokens)` method.

##### [NEW] [app/ai/groq_provider.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/ai/groq_provider.py)
Groq implementation using `groq` Python SDK. Model: `llama-3.3-70b-versatile`. Handles rate limits with exponential backoff.

##### [NEW] [app/ai/prompts.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/ai/prompts.py)
System prompts for:
- General ADHD coaching conversation
- Task decomposition into micro-steps
- CBT-style cognitive restructuring
- Emotional support responses

---

##### [NEW] [app/core/emotion_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/emotion_engine.py)
Hybrid emotion detection:
1. Rule-based keyword matching (fast, no API cost)
2. AI-enhanced classification for ambiguous inputs
Outputs emotional state: `calm`, `focused`, `overwhelmed`, `low`, `anxious`

##### [NEW] [app/core/decision_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/decision_engine.py)
Central controller per Architecture.md:
```python
def decide(context):
    if context.risk_level == "high": return handle_risk()
    if context.emotional_state == "overwhelmed": return cbt_intervention()
    if context.low_energy: return suggest_small_task()
    return suggest_main_task()
```

##### [NEW] [app/core/task_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/task_engine.py)
- `decompose(task_title)` → AI-generated list of 3-7 atomic micro-steps
- `adjust_difficulty(user_id)` → Adaptive difficulty based on completion rate

##### [NEW] [app/core/gamification_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/gamification_engine.py)
- XP award per Blueprint mapping (start=5, step=10, complete=25, recovery=15, cbt=20)
- Level calculation: `level = int(sqrt(total_xp / 50))`
- Anti-failure: no streak penalties, reward re-engagement

##### [NEW] [app/api/routes/chat.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/api/routes/chat.py)
`POST /chat` — Full pipeline:
1. Receive message
2. Detect emotion
3. Run decision engine
4. Generate AI response with appropriate context
5. Award XP if applicable
6. Return response + updated state

##### [NEW] [app/api/routes/tasks.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/api/routes/tasks.py)
- `POST /tasks` — Create task
- `GET /tasks` — List user tasks
- `POST /tasks/{id}/decompose` — AI micro-step breakdown
- `PATCH /tasks/{id}` — Update status (awards XP on completion)
- `PATCH /tasks/{id}/steps/{step_index}` — Toggle micro-step

##### [NEW] [app/api/routes/gamification.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/api/routes/gamification.py)
- `GET /me/xp` — Current XP, level, next-level threshold
- `GET /me/xp/history` — Recent XP log

---

#### Frontend Foundation

##### [NEW] Mobile project scaffold
Initialize with: `npx create-expo-app@latest ./mobile --template blank-typescript`

Key dependencies to install:
```
@react-navigation/native @react-navigation/bottom-tabs @react-navigation/stack
react-native-reanimated react-native-gesture-handler react-native-safe-area-context
react-native-screens react-native-mmkv zustand @tanstack/react-query
axios react-native-svg expo-haptics expo-font
```

##### [NEW] [src/theme/](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/theme/)
Full design system tokens as defined above (colors, typography, spacing, animations, shadows).

##### [NEW] [src/components/ui/](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/components/ui/)
Design system primitives:
- `Text` — Themed typography component with variant prop (h1, h2, body, caption, label)
- `Button` — Primary/secondary/ghost variants with haptic feedback
- `Card` — Dark glassmorphic card with soft shadow
- `ProgressBar` — Animated fill bar using Reanimated
- `Input` — Dark-themed text input with soft focus glow
- `Skeleton` — Loading placeholder with shimmer animation

##### [NEW] [src/navigation/RootNavigator.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/navigation/RootNavigator.tsx)
Bottom tab navigator with 5 tabs:
1. 🏠 **Home** — HomeScreen
2. 💬 **Chat** — ChatScreen
3. ✅ **Tasks** — TaskListScreen → TaskDetailScreen
4. 📊 **Progress** — ProgressScreen
5. ⚙️ **Settings** — SettingsScreen

Stack navigator wrapping the tab navigator for:
- Onboarding flow (Welcome → Assessment → GoalSetup)
- FocusModeScreen (full-screen overlay)
- Clinical Hub (modal stack)

##### [NEW] [src/api/client.ts](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/api/client.ts)
Axios instance with:
- Base URL from env config
- JWT interceptor (auto-attach access token)
- 401 interceptor (auto-refresh, retry)
- Request/response logging in dev

##### [NEW] [src/stores/](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/stores/)
Zustand stores:
- `useAuthStore` — token management, login/logout, persist to MMKV
- `useUserStore` — user profile, XP, level
- `useChatStore` — message history, streaming state
- `useTaskStore` — active tasks, micro-steps
- `useEmotionStore` — current emotional state from backend
- `useGameStore` — XP animations queue, level-up state

---

##### [NEW] [src/screens/onboarding/WelcomeScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/onboarding/WelcomeScreen.tsx)
Animated welcome carousel (3 slides):
1. "Your ADHD companion" — Soft animated illustration
2. "Break tasks into tiny steps" — Micro-step animation
3. "Grow at your pace" — XP tree growth animation

CTA: "Get Started" → GoalSetupScreen → initial AssessmentScreen

##### [NEW] [src/screens/home/HomeScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/home/HomeScreen.tsx)
Per Design.md Home Screen structure:
1. **Greeting + MoodIndicator** — "Good evening, Rudra" + current emotional state
2. **RecommendationCard** — Next best action from decision engine
3. **CurrentTaskWidget** — Active task with micro-step progress
4. **XP Bar + Level** — Persistent progress indicator
5. **QuickActionBar** — Chat, New Task, CBT Exercise

##### [NEW] [src/screens/chat/ChatScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/chat/ChatScreen.tsx)
Conversational AI interface:
- Message list with `MessageBubble` components
- `ChatInput` with send button
- `TypingIndicator` (animated dots) during AI response
- Reasoning display for AI suggestions (per Design.md)
- CBT prompt cards inline when triggered by decision engine

##### [NEW] [src/screens/tasks/TaskListScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/tasks/TaskListScreen.tsx)
Task cards sorted by recommendation priority:
- `TaskCard` with difficulty badge, XP preview, micro-step count
- Swipe-to-complete gesture → XP award animation
- FAB for "Add Task" → AI decomposition

##### [NEW] [src/screens/tasks/TaskDetailScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/tasks/TaskDetailScreen.tsx)
Single-task focus view:
- Task title + difficulty
- Micro-step checklist (animated check on toggle)
- XP tally as steps complete
- "Enter Focus Mode" button → FocusModeScreen

##### [NEW] [src/screens/progress/ProgressScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/progress/ProgressScreen.tsx)
Gamification dashboard:
- Large animated XP bar with level indicator
- Recent XP history list
- Weekly summary card
- Placeholder for skill tree (Phase 4)

##### [NEW] [src/components/gamification/XPPopup.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/components/gamification/XPPopup.tsx)
Global XP award toast:
- Animated "+25 XP" floating up with glow effect
- Level-up celebration animation (confetti + haptic burst)
- Rendered at root level, triggered via `useGameStore`

---

### Phase 2 — Recommendation Engine + Emotion Awareness

> Matches Blueprint Phase 2. System becomes adaptive.

---

#### Backend

##### [NEW] [app/core/recommendation_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/recommendation_engine.py)
Next-best-action logic integrating:
- Current emotional state
- Task completion history (last 7 days)
- Time of day
- Energy level inference
- Clinical state (if assessments completed)

Outputs prioritized list: Task suggestion, Break suggestion, or Therapy suggestion.

##### [MODIFY] [app/core/emotion_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/emotion_engine.py)
Add:
- Emotional state history tracking
- Trend detection (declining mood over N interactions)
- Energy level inference from interaction patterns

##### [NEW] [app/core/feedback_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/feedback_engine.py)
Per Architecture feedback loop:
```python
def feedback_loop(user_id, action):
    update_xp(user_id, action)
    update_behavior_model(user_id)
    update_recommendations(user_id)
```

##### [NEW] [app/api/routes/insights.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/api/routes/insights.py)
`GET /insights` — Returns:
- Focus trends (tasks completed per day, 7-day rolling)
- Mood distribution (pie chart data)
- Best performance windows (time-of-day analysis)
- Completion streaks (anti-failure: only positive framing)

---

#### Frontend

##### [NEW] [src/components/home/RecommendationCard.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/components/home/RecommendationCard.tsx)
Contextual suggestion card:
- Adapts color/icon based on recommendation type (Task=coral, Break=teal, Therapy=purple)
- Reasoning text shown below action
- Single-tap to act

##### [MODIFY] [src/components/home/MoodIndicator.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/components/home/MoodIndicator.tsx)
Enhanced mood display:
- Animated emoji/orb that shifts color based on detected state
- Tappable → "How are you feeling?" quick mood check-in
- Suggested adjustment from backend

##### [NEW] [src/screens/progress/InsightsScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/progress/InsightsScreen.tsx)
Data visualization dashboard:
- `TrendChart` — 7-day task completion line chart (react-native-svg)
- `EnergyCycleGraph` — Time-of-day performance heatmap
- `WeeklySummaryCard` — Natural language summary of the week

---

### Phase 3 — Clinical Modules (CBT + Assessments + Safety)

> Matches Blueprint Phase 3. Adds clinical-grade features.

---

#### Backend

##### [NEW] [app/core/clinical_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/clinical_engine.py)
- Assessment scoring for ASRS, PHQ-9, GAD-7 (deterministic, no AI)
- CBT exercise delivery (cognitive restructuring, behavioral activation)
- Session tracking

##### [NEW] [app/core/risk_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/risk_engine.py)
Risk detection:
- Keyword scanning (deterministic)
- Sentiment threshold monitoring
- Escalation actions: flag state, suggest resources, modify AI tone

##### [NEW] [app/api/routes/assessments.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/api/routes/assessments.py)
- `POST /assessments` — Submit assessment responses, return scored result
- `GET /assessments` — Assessment history with trend
- `GET /assessments/available` — List available instruments

##### [NEW] [app/api/routes/cbt.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/api/routes/cbt.py)
- `GET /cbt/exercises` — Available exercises based on current state
- `POST /cbt/session` — Start/complete CBT exercise (awards XP)

##### [NEW] [app/api/routes/risk.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/api/routes/risk.py)
- `POST /risk-check` — Manual risk assessment trigger
- Automatic integration into `/chat` pipeline

##### [NEW] [app/models/assessment.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/models/assessment.py)
Assessment model: id, user_id, type (asrs/phq9/gad7), responses (JSON), score, severity, created_at

---

#### Frontend

##### [NEW] [src/screens/clinical/ClinicalHubScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/clinical/ClinicalHubScreen.tsx)
Per Design.md Clinical Hub:
1. **Assessments section** — ASRS, PHQ-9, GAD-7 cards with last score + trend arrow
2. **Therapy Modules** — CBT exercises list with completion state
3. **Progress Tracking** — Clinical score trends over time

##### [NEW] [src/screens/clinical/AssessmentScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/clinical/AssessmentScreen.tsx)
Assessment flow:
- One question per screen (low cognitive load per Design.md)
- Progress bar
- Smooth slide transitions (300ms)
- Score result screen with interpretation + next steps

##### [NEW] [src/screens/clinical/CBTExerciseScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/clinical/CBTExerciseScreen.tsx)
Guided CBT exercise:
- Step-by-step cognitive restructuring
- Input fields for thought recording
- AI-generated reframe suggestions
- Completion → XP award

##### [NEW] [src/screens/clinical/SafetyScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/clinical/SafetyScreen.tsx)
Per Design.md Safety Layer:
- Non-intrusive prompt (modal, not blocking)
- Crisis hotline numbers
- Grounding exercises
- Option to connect with professional resources

##### [NEW] [src/components/clinical/SafetyBanner.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/components/clinical/SafetyBanner.tsx)
Global safety banner triggered by risk engine:
- Soft, non-alarming design (warm amber background)
- "We noticed you might be having a tough time. Want to talk about it?"
- Tappable → SafetyScreen

---

### Phase 4 — Gamification Expansion (Skill Tree + Quests)

> Matches Blueprint Phase 4. Deepens engagement loop.

---

#### Backend

##### [NEW] [app/models/quest.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/models/quest.py)
Quest model: id, user_id, type (daily/weekly/adaptive), title, description, target_action, target_count, progress, xp_reward, expires_at, status

##### [MODIFY] [app/core/gamification_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/gamification_engine.py)
Add:
- Quest generation (daily/weekly/adaptive per Blueprint)
- Skill tree domain tracking (Focus, Action, Consistency, Emotional Regulation)
- Adaptive quest assignment: `if avoidance_detected: assign_easy_start_task()`
- Anti-failure logic: reward re-engagement after absence

##### [MODIFY] [app/api/routes/gamification.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/api/routes/gamification.py)
Add:
- `GET /quests/active` — Current quests
- `GET /skill-tree` — Skill domain progress
- `POST /quests/{id}/claim` — Claim quest reward

---

#### Frontend

##### [NEW] [src/components/gamification/SkillTreeNode.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/components/gamification/SkillTreeNode.tsx)
Skill tree visualization:
- 4 domains (Focus, Action, Consistency, Emotional Regulation)
- Nodes that unlock progressively
- Animated glow on newly unlocked nodes
- Minimal structure per Design.md

##### [NEW] [src/components/gamification/QuestCard.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/components/gamification/QuestCard.tsx)
Quest display:
- Progress bar showing completion
- XP reward preview
- Time remaining for daily/weekly
- Claim button with celebration animation

##### [MODIFY] [src/screens/progress/ProgressScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/progress/ProgressScreen.tsx)
Add:
- Active Quests section (horizontal scroll)
- Skill Tree visualization (scrollable grid)
- Achievement unlocks section

---

### Phase 5 — Polish, Patterns & Deployment

> Matches Blueprint Phase 5. Production readiness.

---

#### Backend

##### [NEW] [app/core/pattern_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/pattern_engine.py)
Per Blueprint Pattern Recognition Engine:
- Task completion rate trends
- Time-series behavior analysis
- Mood cycle detection
- Predictive suggestions for optimal task timing

##### [MODIFY] [app/core/recommendation_engine.py](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/app/core/recommendation_engine.py)
Integrate pattern engine outputs for smarter recommendations.

##### [NEW] [Procfile](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/Procfile)
Render deployment: `web: uvicorn main:app --host 0.0.0.0 --port $PORT`

##### [NEW] [render.yaml](file:///c:/Users/rudra/Downloads/tinkering/adhder/backend/render.yaml)
Infrastructure-as-code for Render:
- Web service (FastAPI)
- PostgreSQL database
- Environment variable configuration

---

#### Frontend

##### [NEW] [src/screens/tasks/FocusModeScreen.tsx](file:///c:/Users/rudra/Downloads/tinkering/adhder/mobile/src/screens/tasks/FocusModeScreen.tsx)
Full-screen distraction-free mode:
- Single current micro-step displayed prominently
- Timer (optional pomodoro)
- Ambient background animation (breathing circle)
- Haptic feedback on step completion
- Swipe to next step

##### Performance optimization
- Implement `React.memo` on list items
- Use `FlashList` instead of `FlatList` for long lists
- Image + font preloading in app startup
- Reduce re-renders via Zustand selectors

##### Build & Release
- Configure `eas.json` for Android APK/AAB builds
- Generate release keystore
- Build with `eas build --platform android --profile production`

---

## Open Questions

> [!IMPORTANT]
> **Onboarding depth** — MindFlow's negative reviews cite an excessively long initial survey. How much initial assessment do you want? I suggest a lightweight 3-question mood check-in at onboarding, with full ASRS/PHQ-9/GAD-7 available optionally in the Clinical Hub later.

> [!IMPORTANT]
> **Voice input** — Blueprint mentions "optional voice input." Should we include speech-to-text in Phase 1, or defer to a later phase? This adds complexity (expo-speech, audio permissions).

> [!IMPORTANT]
> **Offline capability** — Architecture mentions "local caching for offline fallback." How much offline support do you want? Options:
> 1. **Minimal** — Cache last-fetched data, show stale state when offline
> 2. **Moderate** — Queue actions offline, sync when reconnected
> 3. **Full** — Local AI fallback (not feasible on free tier)

> [!IMPORTANT]
> **Monetization** — MindFlow charges $30-120/year. Are you planning any monetization, or is this fully free? This affects whether we need in-app purchase infrastructure.

---

## Verification Plan

### Automated Tests

#### Backend
```bash
# Unit tests for deterministic engines
pytest tests/test_gamification_engine.py
pytest tests/test_clinical_engine.py
pytest tests/test_emotion_engine.py

# Integration tests for API endpoints
pytest tests/test_api_chat.py
pytest tests/test_api_tasks.py
pytest tests/test_api_auth.py

# Run all
pytest --cov=app tests/
```

#### Frontend
```bash
# Component tests
npx jest --testPathPattern=components

# Screen snapshot tests
npx jest --testPathPattern=screens

# E2E (Detox - Android)
npx detox test --configuration android.emu.debug
```

### Manual Verification

| Check | Method |
|-------|--------|
| Core chat loop works | Send messages, verify emotion detection + XP award |
| Task decomposition | Create task, trigger AI decomposition, verify micro-steps |
| XP system | Complete tasks/steps, verify XP increments and level formula |
| Dark theme consistency | Visual audit across all screens |
| Animation smoothness | Profile on mid-range Android device (target 60fps) |
| Cold start resilience | Test app behavior when backend is sleeping |
| Assessment scoring | Complete ASRS/PHQ-9, verify deterministic scoring |
| Safety system | Send risk-trigger language, verify safety prompt appears |
| Offline fallback | Disable network, verify cached data displays |

### Build Verification
```bash
# Android debug build
eas build --platform android --profile development

# Android production build
eas build --platform android --profile production
```
