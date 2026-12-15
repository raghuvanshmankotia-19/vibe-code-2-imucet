export type SubjectColor = 'cyan' | 'blue' | 'purple' | 'emerald' | 'amber';

export type ToastColor = 'cyan' | 'amber' | 'rose' | 'emerald';

export interface McqQuestion {
  type: 'mcq';
  q: string;
  opts: string[];
  ans: number;
  concept: string;
  exp: string;
}

export interface TextQuestion {
  type: 'text';
  q: string;
  accepted: string[];
  displayAns: string;
  placeholder?: string;
  concept: string;
  exp: string;
}

export type SyllabusQuestion = McqQuestion | TextQuestion;

export interface Pyq7Yr {
  patterns: string[];
  mustMemorize: string;
  examTrap: string;
}

export interface SyllabusTopic {
  id: string;
  title: string;
  desc: string;
  pyq7yr?: Pyq7Yr;
  questions: SyllabusQuestion[];
}

export interface SyllabusSubject {
  id: string;
  name: string;
  weightage: string;
  color: SubjectColor;
  topics: SyllabusTopic[];
}

export interface EvaluationItem {
  qNum: number;
  isCorrect: boolean;
  userDisplay: string;
  correctDisplay: string;
  concept: string;
}

export interface TopicResponseState {
  answers: Record<number, number | string>;
  submitted: boolean;
  score: number;
  imuNetScore: number;
  wrongCount: number;
  unattemptedCount: number;
  results: EvaluationItem[];
}

export interface TopicMasteryRecord {
  bestScore: number;
  attempts: number;
}
