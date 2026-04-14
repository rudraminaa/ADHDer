/**
 * ADHDer — Assessment Utilities
 * Deterministic scoring for ASRS, PHQ-9, GAD-7
 */

import { SurveyQuestion } from '../types';

// ASRS (Adult ADHD Self-Report Scale) — 6 screening questions
export const ASRS_QUESTIONS: SurveyQuestion[] = [
  {
    id: 'asrs_1',
    text: 'How often do you have trouble wrapping up the final details of a project, once the challenging parts have been done?',
    category: 'attention',
    options: [
      { label: 'Never', value: 0 },
      { label: 'Rarely', value: 1 },
      { label: 'Sometimes', value: 2 },
      { label: 'Often', value: 3 },
      { label: 'Very Often', value: 4 },
    ],
  },
  {
    id: 'asrs_2',
    text: 'How often do you have difficulty getting things in order when you have to do a task that requires organization?',
    category: 'attention',
    options: [
      { label: 'Never', value: 0 },
      { label: 'Rarely', value: 1 },
      { label: 'Sometimes', value: 2 },
      { label: 'Often', value: 3 },
      { label: 'Very Often', value: 4 },
    ],
  },
  {
    id: 'asrs_3',
    text: 'How often do you have problems remembering appointments or obligations?',
    category: 'attention',
    options: [
      { label: 'Never', value: 0 },
      { label: 'Rarely', value: 1 },
      { label: 'Sometimes', value: 2 },
      { label: 'Often', value: 3 },
      { label: 'Very Often', value: 4 },
    ],
  },
  {
    id: 'asrs_4',
    text: 'When you have a task that requires a lot of thought, how often do you avoid or delay getting started?',
    category: 'attention',
    options: [
      { label: 'Never', value: 0 },
      { label: 'Rarely', value: 1 },
      { label: 'Sometimes', value: 2 },
      { label: 'Often', value: 3 },
      { label: 'Very Often', value: 4 },
    ],
  },
  {
    id: 'asrs_5',
    text: 'How often do you fidget or squirm with your hands or feet when you have to sit down for a long time?',
    category: 'hyperactivity',
    options: [
      { label: 'Never', value: 0 },
      { label: 'Rarely', value: 1 },
      { label: 'Sometimes', value: 2 },
      { label: 'Often', value: 3 },
      { label: 'Very Often', value: 4 },
    ],
  },
  {
    id: 'asrs_6',
    text: 'How often do you feel overly active and compelled to do things, like you were driven by a motor?',
    category: 'hyperactivity',
    options: [
      { label: 'Never', value: 0 },
      { label: 'Rarely', value: 1 },
      { label: 'Sometimes', value: 2 },
      { label: 'Often', value: 3 },
      { label: 'Very Often', value: 4 },
    ],
  },
];

// PHQ-9 (Patient Health Questionnaire - Depression)
export const PHQ9_QUESTIONS: SurveyQuestion[] = [
  { id: 'phq9_1', text: 'Little interest or pleasure in doing things', category: 'emotional',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'phq9_2', text: 'Feeling down, depressed, or hopeless', category: 'emotional',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'phq9_3', text: 'Trouble falling or staying asleep, or sleeping too much', category: 'lifestyle',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'phq9_4', text: 'Feeling tired or having little energy', category: 'lifestyle',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'phq9_5', text: 'Poor appetite or overeating', category: 'lifestyle',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'phq9_6', text: 'Feeling bad about yourself or that you are a failure', category: 'emotional',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'phq9_7', text: 'Trouble concentrating on things, such as reading or watching TV', category: 'attention',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'phq9_8', text: 'Moving or speaking so slowly that other people could have noticed', category: 'hyperactivity',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'phq9_9', text: 'Thoughts that you would be better off dead, or of hurting yourself', category: 'emotional',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
];

// GAD-7 (Generalized Anxiety Disorder)
export const GAD7_QUESTIONS: SurveyQuestion[] = [
  { id: 'gad7_1', text: 'Feeling nervous, anxious, or on edge', category: 'emotional',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'gad7_2', text: 'Not being able to stop or control worrying', category: 'emotional',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'gad7_3', text: 'Worrying too much about different things', category: 'emotional',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'gad7_4', text: 'Trouble relaxing', category: 'emotional',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'gad7_5', text: 'Being so restless that it is hard to sit still', category: 'hyperactivity',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'gad7_6', text: 'Becoming easily annoyed or irritable', category: 'emotional',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
  { id: 'gad7_7', text: 'Feeling afraid, as if something awful might happen', category: 'emotional',
    options: [{ label: 'Not at all', value: 0 }, { label: 'Several days', value: 1 }, { label: 'More than half', value: 2 }, { label: 'Nearly every day', value: 3 }] },
];

// Onboarding-specific survey (lifestyle + ADHD patterns)
export const ONBOARDING_QUESTIONS: SurveyQuestion[] = [
  {
    id: 'onb_1',
    text: 'How would you describe your energy levels throughout the day?',
    category: 'lifestyle',
    options: [
      { label: 'Consistently low', value: 0 },
      { label: 'Low in the morning, better later', value: 1 },
      { label: 'High peaks and crashes', value: 2 },
      { label: 'Generally good with some dips', value: 3 },
    ],
  },
  {
    id: 'onb_2',
    text: 'How often do you feel overwhelmed by your to-do list?',
    category: 'attention',
    options: [
      { label: 'Rarely', value: 0 },
      { label: 'Sometimes', value: 1 },
      { label: 'Often', value: 2 },
      { label: 'Almost always', value: 3 },
    ],
  },
  {
    id: 'onb_3',
    text: 'When starting a new task, what do you struggle with most?',
    category: 'attention',
    options: [
      { label: 'Getting started', value: 0 },
      { label: 'Staying focused', value: 1 },
      { label: 'Breaking it into steps', value: 2 },
      { label: 'All of the above', value: 3 },
    ],
  },
  {
    id: 'onb_4',
    text: 'How do you typically respond to setbacks or missed deadlines?',
    category: 'emotional',
    options: [
      { label: 'I bounce back quickly', value: 0 },
      { label: 'I feel frustrated but move on', value: 1 },
      { label: 'I spiral into self-criticism', value: 2 },
      { label: 'I shut down and avoid', value: 3 },
    ],
  },
  {
    id: 'onb_5',
    text: 'What time of day do you feel most productive?',
    category: 'lifestyle',
    options: [
      { label: 'Early morning', value: 0 },
      { label: 'Late morning', value: 1 },
      { label: 'Afternoon', value: 2 },
      { label: 'Night', value: 3 },
    ],
  },
  {
    id: 'onb_6',
    text: 'How would you rate your sleep quality?',
    category: 'lifestyle',
    options: [
      { label: 'Good — I sleep well', value: 0 },
      { label: 'Okay — some trouble', value: 1 },
      { label: 'Poor — I struggle often', value: 2 },
      { label: 'Very poor — it affects my day', value: 3 },
    ],
  },
];

// Scoring functions
export function calculateAssessmentScore(responses: number[]): number {
  return responses.reduce((sum, val) => sum + val, 0);
}

export function getASRSSeverity(score: number): string {
  if (score <= 9) return 'Low likelihood of ADHD';
  if (score <= 13) return 'Possible ADHD — consider further evaluation';
  return 'High likelihood of ADHD — evaluation recommended';
}

export function getPHQ9Severity(score: number): string {
  if (score <= 4) return 'Minimal depression';
  if (score <= 9) return 'Mild depression';
  if (score <= 14) return 'Moderate depression';
  if (score <= 19) return 'Moderately severe depression';
  return 'Severe depression';
}

export function getGAD7Severity(score: number): string {
  if (score <= 4) return 'Minimal anxiety';
  if (score <= 9) return 'Mild anxiety';
  if (score <= 14) return 'Moderate anxiety';
  return 'Severe anxiety';
}
