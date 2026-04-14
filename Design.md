# ADHDer — Design Blueprint

## Design Principle

Every UI component must map to:

* A system module, or
* A measurable behavioral outcome

No purely decorative elements.

---

## Platform Constraint

* Target platform: Android only
* Design must account for:

  * varying screen sizes
  * performance constraints
  * touch-first interaction

---

## System-to-UI Mapping

| System Module         | UI Representation         |
| --------------------- | ------------------------- |
| Task Engine           | Task cards, focus mode    |
| Emotion Engine        | Mood indicators, AI tone  |
| Clinical Engine       | Therapy hub, assessments  |
| Game Engine           | XP bar, level, skill tree |
| Recommendation Engine | Suggestion cards          |
| Memory System         | Insights dashboard        |

---

## Global Design Language

### Visual Style

* Dark theme
* Low contrast
* Soft color palette
* Minimal layout

### Behavior

* State-aware UI:

  * energy
  * mood
  * performance

---

## Home Screen

### Structure

1. Recommendation Panel

   * Displays next best action
   * Derived from recommendation engine

2. Current Task

   * Single active task
   * Micro-step focus

3. Progress Indicator

   * XP bar
   * Level
   * Growth visualization

4. Emotional Status

   * Current state
   * Suggested adjustment

---

## AI Interface

### Features

* Conversational layout
* Minimal visual noise

### Additions

* Display reasoning for suggestions
* Integrate CBT prompts

---

## Task Interface

### Features

* Micro-step breakdown
* Difficulty tagging
* XP preview

---

## Clinical Hub

### Sections

1. Assessments

   * ASRS
   * PHQ-9
   * GAD-7

2. Therapy Modules

   * CBT exercises
   * Behavioral activation

3. Progress Tracking

   * Trends over time

---

## Safety Layer

### Trigger Conditions

* High risk score
* Negative sentiment patterns

### UI Behavior

* Non-intrusive prompt
* Clear support options

---

## Gamification Interface

### XP System

* Persistent but unobtrusive

### Progress Visualization

* Growth-based representation

### Skill Tree

* Minimal structure
* Progressive unlocking

---

## Insights Dashboard

### Data Sources

* Memory system
* Pattern engine

### Outputs

* Focus trends
* Energy cycles
* Performance windows

---

## Feedback Loop UI

### Representation

* Action → reward → improvement

### Elements

* Weekly summaries
* Progress indicators

---

## Recommendation System UI

### Presentation

* Contextual suggestions
* Prioritized actions

### Types

* Task
* Break
* Therapy

---

## Interaction Design

### Principles

* Low cognitive load
* Single-action screens
* Immediate feedback

---

## Animation Guidelines

* Duration: 200–400ms
* Smooth transitions
* No abrupt motion

---

## Constraints

Avoid:

* Complex dashboards
* Excessive metrics
* High visual noise

---

## Balance Model

| Layer        | Weight |
| ------------ | ------ |
| UI Calmness  | 40%    |
| AI Guidance  | 25%    |
| Gamification | 20%    |
| Clinical     | 15%    |

---

## Summary

The interface is a system-driven layer that:

* surfaces backend intelligence
* guides user behavior
* reinforces action through feedback

Every interaction should move the user toward a measurable behavioral outcome.

---
[text](https://www.figma.com/design/wJ2ZsncwoYsbnWVlMrURjL/Untitled?node-id=2-1007&t=prZwBZuMcuvNjyL0-1)