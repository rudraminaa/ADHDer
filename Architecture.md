# ADHDer — Cloud Architecture (Aligned v2)

## Overview

This document defines the cloud-based architecture for ADHDer, aligned with:

* System Blueprint (core modules and logic)
* Design Blueprint (UI ↔ system mapping)
* Android-only constraints

The system is structured as a **backend-driven adaptive loop**:

> Input → Emotion → Decision → Action → Reward → Update

---

## System Architecture

```plaintext
[Android App (React Native)]
        ↓
[Backend API Layer]
        ↓
 ┌───────────────┬───────────────┬───────────────┬───────────────┐
 ↓               ↓               ↓               ↓
AI Service   Database        Cache        External APIs
(Groq/OpenAI) (PostgreSQL)  (Redis)      (optional)
```

---

## Design Principles

* All decision-making occurs in backend
* AI is used only for generation, not control logic
* System behavior must be deterministic where possible
* Every user action updates system state
* Architecture must support low-resource Android devices

---

## Core Processing Pipeline

```plaintext
User Input
   ↓
Input Processing
   ↓
Emotion Detection
   ↓
Decision Engine (Recommendation)
   ↓
Action Execution (Task / CBT / Suggestion)
   ↓
Gamification Update (XP)
   ↓
State Persistence (Database)
   ↓
Feedback Loop Update
```

---

## Frontend Layer (Android)

### Responsibilities

* Render UI (tasks, chat, progress, insights)
* Capture user input (text / optional voice)
* Display:

  * recommendations
  * emotional state
  * XP and progression
* Maintain minimal local state

### Constraints

* Optimize for low RAM devices
* Avoid heavy background processes
* Use local caching for offline fallback
* Ensure smooth performance on mid-range Android devices

---

## Backend Layer (FastAPI)

### Responsibilities

* Central decision engine
* API routing
* AI orchestration
* Data persistence
* Gamification logic
* Clinical evaluation logic

---

## Core Backend Modules

---

### 1. Input Processing Layer

```python
def process_input(user_id, message):
    emotion = detect_emotion(message)
    update_emotion_state(user_id, emotion)

    return decision_engine(user_id, message)
```

---

### 2. Emotion Engine

#### Responsibilities

* Sentiment analysis
* Emotional classification
* State tracking

#### Example

```python
def detect_emotion(message):
    # simple + AI hybrid approach
    return classify_emotion(message)
```

---

### 3. Decision Engine (Recommendation Engine)

#### Role

Central system controller.

#### Responsibilities

* Select next action
* Prioritize interventions
* Integrate:

  * emotion
  * behavior
  * clinical state

#### Example

```python
def decision_engine(user_id, message):
    context = build_full_context(user_id)

    if context["risk_level"] == "high":
        return handle_risk()

    if context["emotional_state"] == "overwhelmed":
        return cbt_intervention()

    if context["low_energy"]:
        return suggest_small_task()

    return suggest_main_task()
```

---

### 4. Task Engine

* Task decomposition
* Micro-step generation
* Adaptive difficulty

---

### 5. Clinical Engine

#### Responsibilities

* Assessment scoring
* CBT delivery
* Risk detection

---

### API Endpoints

```plaintext
POST /chat
POST /task/decompose
POST /assessment
POST /cbt
POST /risk-check
GET  /insights
```

---

### 6. Gamification Engine

#### Responsibilities

* XP calculation
* Level updates
* Progress tracking

```python
def award_xp(user_id, action):
    xp_map = {
        "start_task": 5,
        "complete_task": 25,
        "cbt_complete": 20,
        "recovery": 15
    }
    update_user_xp(user_id, xp_map[action])
```

---

### 7. Feedback Loop Engine

#### Role

Ensures system adaptation.

```python
def feedback_loop(user_id, action):
    update_xp(user_id, action)
    update_behavior_model(user_id)
    update_recommendations(user_id)
```

---

### 8. Memory System

#### Storage

* PostgreSQL:

  * users
  * tasks
  * xp_logs
  * assessments
  * emotional_states

---

## AI Integration Layer

### Providers

* Groq (primary)
* OpenAI (fallback)

### Usage

Use AI only for:

* text generation
* task breakdown
* CBT-style responses

Avoid AI for:

* scoring
* XP calculation
* system decisions

---

## Database Schema (Simplified)

### users

```plaintext
id, email, xp, level, created_at
```

### tasks

```plaintext
id, user_id, title, status, difficulty
```

### xp_logs

```plaintext
id, user_id, action, xp, timestamp
```

### assessments

```plaintext
id, user_id, type, score, created_at
```

### emotional_states

```plaintext
id, user_id, state, timestamp
```

---

## Deployment (Free Tier)

### Platform

* Render or Railway

### Setup

* Backend service
* PostgreSQL instance

---

### Commands

```bash
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 10000
```

---

## Free Tier Constraints

### Cold Starts

* Backend sleeps after inactivity

### Resource Limits

* Limited CPU and memory

---

## Optimization Strategies

* Cache repeated responses
* Prefer rule-based logic over AI calls
* Batch updates where possible
* Minimize unnecessary API calls

---

## Security

* Use JWT authentication
* Validate all inputs
* Do not expose API keys
* Implement rate limiting

---

## Data Flow Summary

```plaintext
User → Input → Emotion → Decision → Action
                      ↓
                 Database Update
                      ↓
               Feedback Loop Update
                      ↓
              Next Recommendation
```

---

## Summary

This architecture:

* Fully aligns with system and design blueprints
* Implements all required modules (emotion, clinical, gamification)
* Supports Android constraints
* Maintains a backend-controlled adaptive loop

The system is structured to evolve into a production-grade platform without major redesign.

---
